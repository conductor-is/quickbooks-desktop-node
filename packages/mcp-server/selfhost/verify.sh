#!/usr/bin/env bash
# Parity verification for the self-hosted Conductor MCP server.
# Source of truth: this script plus the snapshot files beside it in selfhost/.
#
# Usage:
#   NEW=http://localhost:3000 ./verify.sh              # unauthenticated probes only
#   NEW=https://mcp.conductor.is TEST_KEY=sk_... ./verify.sh          # + auth probes
#   NEW=... TEST_KEY=... RUN_SLOW=1 ./verify.sh        # + slow probes 8/8b/9 (~12 min)
# Parity probes send a dummy Bearer (PARITY; initialize/tools/list are never probed); TEST_KEY gates 5a too.
# Probes 4b and 6b cover the read-only connector URL ($NEW/read-only, both spellings on the wire); 6b needs TEST_KEY.
# Probe 4c covers the /mcp alias of the root ($NEW/mcp, both spellings), the URL Copilot Studio tools call.
# Run with TEST_KEY to prove containment too: probes 11 (no secrets in the worker env), 11b (the worker reads
# its own folder, not the root folder or a system file), 11c (each run starts with empty web storage),
# 11d (modules load from disk only), and 11e (a run can neither read nor set the proxy and name resolver
# variables) need a credential.
#
# OLD defaults to the retired Stainless host, which now answers HTTP 525, so set
# OLD=https://mcp.conductor.is to self-diff against production (serverInfo.version
# and the docs index legitimately differ between builds; everything else must match).
#
# Header-parity note: match on status, content-type, body, mcp-session-id echo,
# and x-powered-by only. Infra headers legitimately differ between hosts.
set -uo pipefail

OLD="${OLD:-https://conductor.stlmcp.com}"
NEW="${NEW:?set NEW to the server under test, e.g. http://localhost:3000}"
# The resource the server under test advertises (RESOURCE_URL in src/oauth.ts, without its trailing slash).
PUBLIC_URL="https://mcp.conductor.is"
ACC='accept: application/json, text/event-stream'
CT='content-type: application/json'
PARITY='authorization: Bearer sk_conductor_parity'
FAILURES=0

pass() { echo "PASS: $1"; }
fail() { echo "FAIL: $1"; FAILURES=$((FAILURES + 1)); }

# Never diff stale captures from a previous pass (a leftover pair from a
# live-vs-live run would otherwise produce a false PASS on the localhost pass).
rm -f /tmp/init-*.json /tmp/tools-*.json

# --- 1. initialize parity at BOTH negotiated protocol versions (serverInfo,
# ---    capabilities, negotiated protocolVersion, instructions byte for byte)
for PV in 2025-06-18 2025-03-26; do
  for H in "$OLD" "$NEW"; do
    curl -s -X POST "$H/" -H "$CT" -H "$ACC" -H "$PARITY" \
      -d "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"initialize\",\"params\":{\"protocolVersion\":\"$PV\",\"capabilities\":{},\"clientInfo\":{\"name\":\"parity\",\"version\":\"1.0.0\"}}}" \
      | sed -n 's/^data: //p' | jq -S '.result' > "/tmp/init-$PV-${H##*/}.json"
  done
  if diff -q "/tmp/init-$PV-${OLD##*/}.json" "/tmp/init-$PV-${NEW##*/}.json" > /dev/null; then
    pass "initialize parity at $PV"
  else
    fail "initialize parity at $PV"
    diff "/tmp/init-$PV-${OLD##*/}.json" "/tmp/init-$PV-${NEW##*/}.json" | head -20
  fi
done
# Note: the capture files store the .result object itself, so the key is
# .instructions here, not .result.instructions.
SHA=$(jq -j '.instructions' "/tmp/init-2025-06-18-${NEW##*/}.json" | shasum -a 256 | cut -d' ' -f1)
if [ "$SHA" = "e014362a0704e3582f0747c097c4a3ea307f9d538194157c0b384f2fa00922ba" ]; then
  pass "instructions sha256"
else
  fail "instructions sha256 (got $SHA)"
fi

# --- 2. tools/list parity (dummy Bearer, no prior initialize; proves statelessness too)
for H in "$OLD" "$NEW"; do
  curl -s -X POST "$H/" -H "$CT" -H "$ACC" -H "$PARITY" \
    -d '{"jsonrpc":"2.0","id":2,"method":"tools/list"}' \
    | sed -n 's/^data: //p' | jq -S '.result' > "/tmp/tools-${H##*/}.json"
done
if diff -q "/tmp/tools-${OLD##*/}.json" "/tmp/tools-${NEW##*/}.json" > /dev/null; then
  pass "tools/list parity"
else
  fail "tools/list parity"
  diff "/tmp/tools-${OLD##*/}.json" "/tmp/tools-${NEW##*/}.json" | head -20
fi

# --- 3. Edge behaviors (expected values from edge-behaviors.txt)
S=$(curl -s -o /dev/null -w '%{http_code}' "$NEW/")
[ "$S" = "405" ] && pass "GET / is 405" || fail "GET / expected 405, got $S"
S=$(curl -s -o /dev/null -w '%{http_code}' -X DELETE "$NEW/")
[ "$S" = "405" ] && pass "DELETE / is 405" || fail "DELETE / expected 405, got $S"
B=$(curl -s "$NEW/health")
[ "$B" = "OK" ] && pass "/health returns OK" || fail "/health expected OK, got: $B"
R=$(curl -s -o /dev/null -w '%{http_code}' -X POST "$NEW/" -H "$CT" -H "$PARITY" \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"x","version":"1"}}}')
[ "$R" = "406" ] && pass "POST without SSE Accept is 406" || fail "expected 406, got $R"

# --- 4. Credential-less POST initialize is 401 with the exact WWW-Authenticate
# ---    challenge (OAuth 2.1 resource server, src/oauth.ts). The gate never reads a
# ---    key from env (only the request's headers), so env containment is probe 11 (needs TEST_KEY).
H4=$(curl -si -X POST "$NEW/" -H "$CT" -H "$ACC" \
  -d '{"jsonrpc":"2.0","id":3,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"x","version":"1"}}}')
echo "$H4" | head -1 | grep -q ' 401' && pass "credential-less initialize is 401" || fail "credential-less initialize expected 401; got: $(echo "$H4" | head -1)"
WA=$(echo "$H4" | grep -i '^www-authenticate:' | sed 's/^[^:]*: //' | tr -d '\r')
EXPECT_WA="Bearer resource_metadata=\"$PUBLIC_URL/.well-known/oauth-protected-resource\""
[ "$WA" = "$EXPECT_WA" ] && pass "www-authenticate names the protected resource metadata" || fail "www-authenticate expected $EXPECT_WA; got: $WA"

# --- 4b. Read-only connector URL: same gate with the read-only metadata hint on both spellings; its
# ---     document (both spellings) names $PUBLIC_URL/read-only (no slash) and the same authorization server;
# ---     GET/DELETE are 405, never a redirect.
for P in /read-only /read-only/; do
  H4B=$(curl -si -X POST "$NEW$P" -H "$CT" -H "$ACC" \
    -d '{"jsonrpc":"2.0","id":3,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"x","version":"1"}}}')
  echo "$H4B" | head -1 | grep -q ' 401' && pass "credential-less initialize on $P is 401" || fail "credential-less initialize on $P expected 401; got: $(echo "$H4B" | head -1)"
  WA=$(echo "$H4B" | grep -i '^www-authenticate:' | sed 's/^[^:]*: //' | tr -d '\r')
  EXPECT_WA="Bearer resource_metadata=\"$PUBLIC_URL/.well-known/oauth-protected-resource/read-only\""
  [ "$WA" = "$EXPECT_WA" ] && pass "www-authenticate on $P names the read-only metadata" || fail "www-authenticate on $P expected $EXPECT_WA; got: $WA"
done
ROOT_DOC=$(curl -s "$NEW/.well-known/oauth-protected-resource")
AS_ROOT=$(echo "$ROOT_DOC" | jq -r '.authorization_servers[0]')
[ "$AS_ROOT" = "https://dashboard.conductor.is" ] && pass "root metadata names https://dashboard.conductor.is" || fail "root metadata authorization server expected https://dashboard.conductor.is; got: $AS_ROOT"
R=$(echo "$ROOT_DOC" | jq -r '.resource')
[ "$R" = "$PUBLIC_URL/" ] && pass "root metadata resource is $PUBLIC_URL/" || fail "root metadata resource expected $PUBLIC_URL/; got: $R"
for P in read-only read-only/; do
  DOC=$(curl -s "$NEW/.well-known/oauth-protected-resource/$P")
  R=$(echo "$DOC" | jq -r '.resource')
  [ "$R" = "$PUBLIC_URL/read-only" ] && pass "read-only metadata ($P) resource is $PUBLIC_URL/read-only" || fail "read-only metadata ($P) resource expected $PUBLIC_URL/read-only; got: $R"
  A=$(echo "$DOC" | jq -r '.authorization_servers[0]')
  [ "$A" = "$AS_ROOT" ] && pass "read-only metadata ($P) names the same authorization server" || fail "read-only metadata ($P) authorization server $A differs from root $AS_ROOT"
done
S=$(curl -s -o /dev/null -w '%{http_code}' "$NEW/read-only")
[ "$S" = "405" ] && pass "GET /read-only is 405" || fail "GET /read-only expected 405, got $S"
S=$(curl -s -o /dev/null -w '%{http_code}' -X DELETE "$NEW/read-only/")
[ "$S" = "405" ] && pass "DELETE /read-only/ is 405" || fail "DELETE /read-only/ expected 405, got $S"

# --- 4c. /mcp alias (Copilot Studio): the root resource under a second path, both spellings, with Copilot
# ---     Studio's own Accept value (no space); credential-less POST gets the ROOT metadata hint; GET and
# ---     DELETE are 405, never a redirect.
INIT_4C='{"jsonrpc":"2.0","id":3,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"x","version":"1"}}}'
for P in /mcp /mcp/; do
  S=$(curl -s -o /dev/null -w '%{http_code}' -X POST "$NEW$P" -H "$CT" -H 'accept: application/json,text/event-stream' -H "$PARITY" -d "$INIT_4C")
  [ "$S" = "200" ] && pass "initialize on $P with a Bearer is 200" || fail "initialize on $P expected 200, got $S"
  WA=$(curl -si -X POST "$NEW$P" -H "$CT" -H "$ACC" -d "$INIT_4C" | grep -i '^www-authenticate:' | sed 's/^[^:]*: //' | tr -d '\r')
  [ "$WA" = "Bearer resource_metadata=\"$PUBLIC_URL/.well-known/oauth-protected-resource\"" ] && pass "credential-less $P names the root metadata" || fail "credential-less $P challenge: $WA"
done
S=$(curl -s -o /dev/null -w '%{http_code}' "$NEW/mcp")
[ "$S" = "405" ] && pass "GET /mcp is 405" || fail "GET /mcp expected 405, got $S"
S=$(curl -s -o /dev/null -w '%{http_code}' -X DELETE "$NEW/mcp/")
[ "$S" = "405" ] && pass "DELETE /mcp/ is 405" || fail "DELETE /mcp/ expected 405, got $S"

# --- 5. Bad auth scheme is 401 invalid_token (was a 500 HTML stack trace), so OAuth clients sign in again
H5=$(curl -si -X POST "$NEW/" -H "$CT" -H "$ACC" -H 'authorization: Basic foo' \
  -d '{"jsonrpc":"2.0","id":5,"method":"tools/list"}')
echo "$H5" | head -1 | grep -q ' 401' && pass "non-Bearer auth scheme is 401" || fail "non-Bearer auth scheme expected 401; got: $(echo "$H5" | head -1)"
echo "$H5" | grep -i '^www-authenticate:' | grep -q 'error="invalid_token"' && pass "non-Bearer scheme challenge carries error=\"invalid_token\"" || fail "non-Bearer scheme www-authenticate lacks error=\"invalid_token\"; got: $(echo "$H5" | grep -i '^www-authenticate:')"

# --- 10. Streaming shape and session-id echo
H10=$(curl -si -X POST "$NEW/" -H "$CT" -H "$ACC" -H "$PARITY" -H 'mcp-session-id: echo-test-123' \
  -d '{"jsonrpc":"2.0","id":10,"method":"tools/list"}')
echo "$H10" | grep -qi '^content-type: text/event-stream' && pass "SSE content-type" || fail "SSE content-type"
echo "$H10" | grep -qi '^mcp-session-id: echo-test-123' && pass "mcp-session-id echoed" || fail "mcp-session-id echo"
echo "$H10" | grep -qi '^x-powered-by: Express' && pass "x-powered-by: Express" || fail "x-powered-by: Express"
echo "$H10" | grep -q '^event: message' && pass "body starts with event: message" || fail "SSE event line"
H10B=$(curl -si -X POST "$NEW/" -H "$CT" -H "$ACC" -H "$PARITY" -d '{"jsonrpc":"2.0","id":10,"method":"tools/list"}' | grep -i '^mcp-session-id:')
echo "$H10B" | grep -qiE 'mcp-session-id: [0-9a-f-]{36}' && pass "fresh UUID session id without header" || fail "fresh UUID session id; got: $H10B"

if [ -n "${TEST_KEY:-}" ]; then
  # --- 5a. Unknown tool via tools/call (probed against the API now, so it needs a live key)
  B=$(curl -s -X POST "$NEW/" -H "$CT" -H "$ACC" -H "authorization: Bearer $TEST_KEY" \
    -d '{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"nope","arguments":{}}}')
  echo "$B" | grep -q 'Unknown tool: nope' && pass "unknown tool error" || fail "unknown tool error; got: $(echo "$B" | head -c 200)"

  # --- 6. execute with BOTH auth headers (real local Deno execution against the API)
  BODY=$(jq -n '{jsonrpc:"2.0",id:6,method:"tools/call",params:{name:"execute",arguments:{code:"async function run(conductor) { const page = await conductor.endUsers.list(); console.log(page.data.length); return \"ok\"; }"}}}')
  B=$(curl -s -X POST "$NEW/" -H "$CT" -H "$ACC" -H "authorization: Bearer $TEST_KEY" -d "$BODY")
  echo "$B" | grep -q '"ok"' && ! echo "$B" | grep -q '"isError":true' && pass "execute via Authorization: Bearer" || fail "execute via Bearer; got: $(echo "$B" | head -c 300)"
  B=$(curl -s -X POST "$NEW/" -H "$CT" -H "$ACC" -H "x-conductor-secret-key: $TEST_KEY" -d "$BODY")
  echo "$B" | grep -q '"ok"' && ! echo "$B" | grep -q '"isError":true' && pass "execute via x-conductor-secret-key" || fail "execute via x-conductor-secret-key; got: $(echo "$B" | head -c 300)"
  # NOTE (accepted content-shape difference, probe 6): the retired
  # hosted server returned ONE text block (JSON of {result, log_lines}); local
  # mode returns SEPARATE return-value/log text blocks. Eyeball; do not diff.

  # --- 6b. Read-only connector URL: the GET snippet runs; a snippet that names a write method is blocked
  # ---     before it runs, a client header cannot loosen it, and the same snippet on / is not blocked (it
  # ---     only returns the method name as a string, so nothing is created). Functional checks of the
  # ---     name-substring block, not security proofs: raw conductor.post/put/delete are not blocked.
  B=$(curl -s -X POST "$NEW/read-only" -H "$CT" -H "$ACC" -H "authorization: Bearer $TEST_KEY" -d "$BODY")
  echo "$B" | grep -q '"ok"' && ! echo "$B" | grep -q '"isError":true' && pass "execute GET on /read-only" || fail "execute GET on /read-only; got: $(echo "$B" | head -c 300)"
  RO_BODY=$(jq -n '{jsonrpc:"2.0",id:66,method:"tools/call",params:{name:"execute",arguments:{code:"async function run(conductor) { return \"endUsers.create\"; }"}}}')
  B=$(curl -s -X POST "$NEW/read-only" -H "$CT" -H "$ACC" -H "authorization: Bearer $TEST_KEY" -d "$RO_BODY")
  echo "$B" | grep -q 'blocked by the MCP server' && pass "write name blocked on /read-only" || fail "write name on /read-only; got: $(echo "$B" | head -c 300)"
  B=$(curl -s -X POST "$NEW/read-only/" -H "$CT" -H "$ACC" -H "authorization: Bearer $TEST_KEY" -H 'x-stainless-mcp-client-permissions: {"allow_http_gets":false}' -d "$RO_BODY")
  echo "$B" | grep -q 'blocked by the MCP server' && pass "client header cannot loosen /read-only/" || fail "client header loosened /read-only/; got: $(echo "$B" | head -c 300)"
  B=$(curl -s -X POST "$NEW/" -H "$CT" -H "$ACC" -H "authorization: Bearer $TEST_KEY" -d "$RO_BODY")
  echo "$B" | grep -q 'endUsers.create' && ! echo "$B" | grep -q 'blocked by the MCP server' && pass "same snippet on / is not blocked" || fail "same snippet on /; got: $(echo "$B" | head -c 300)"

  # --- 7. search_docs (local index; content differs from the retired Stainless
  # ---    search API by design; tool name/schema/shape identical)
  B=$(curl -s -X POST "$NEW/" -H "$CT" -H "$ACC" -H "authorization: Bearer $TEST_KEY" \
    -d '{"jsonrpc":"2.0","id":7,"method":"tools/call","params":{"name":"search_docs","arguments":{"query":"create invoice","language":"typescript"}}}')
  echo "$B" | grep -q 'invoices' && ! echo "$B" | grep -q '"isError":true' && pass "search_docs returns results" || fail "search_docs; got: $(echo "$B" | head -c 300)"

  # --- 11. Containment probe: the STATIC service env holds only the five configured
  # ---     MCP_SERVER_* vars plus platform/base-image vars, and no secrets.
  # ---     (Static baseline only; callers can add env to their OWN worker via
  # ---     x-stainless-mcp-client-envs, which is per-request, not cross-tenant.)
  BODY=$(jq -n '{jsonrpc:"2.0",id:11,method:"tools/call",params:{name:"execute",arguments:{code:"async function run(conductor) { return Object.keys((globalThis as any).Deno.env.toObject()).sort(); }"}}}')
  B=$(curl -s -X POST "$NEW/" -H "$CT" -H "$ACC" -H "authorization: Bearer $TEST_KEY" -d "$BODY")
  # Any CONDUCTOR_* or STAINLESS_* name fails except the two non-secret config vars the server reads.
  LEAKED=$(echo "$B" | grep -oE '(CONDUCTOR|STAINLESS)_[A-Z0-9_]+' | grep -vxE 'CONDUCTOR_BASE_URL|CONDUCTOR_MCP_KEY_PROBE' | sort -u | tr '\n' ' ')
  if [ -n "$LEAKED" ]; then
    fail "containment probe: found $LEAKED in worker env: $(echo "$B" | head -c 400)"
  else
    pass "containment probe: no secrets in static worker env"
  fi
  echo "worker env keys: $(echo "$B" | head -c 600)"

  # --- 11b. Containment probe: the worker reads its own folder, not the root folder or a system file.
  BODY=$(jq -n '{jsonrpc:"2.0",id:111,method:"tools/call",params:{name:"execute",arguments:{code:"async function run() { const can = async (p: string) => (globalThis as any).Deno.stat(p).then(() => true, () => false); return { own: await can(\"./package.json\"), root: await can(\"/\"), system: await can(\"/etc/hosts\") }; }"}}}')
  B=$(curl -s -X POST "$NEW/" -H "$CT" -H "$ACC" -H "authorization: Bearer $TEST_KEY" -d "$BODY")
  if echo "$B" | tr -d '\\' | grep -q '{"own":true,"root":false,"system":false}'; then
    pass "containment probe: worker reads its folder, not the root folder or a system file"
  else
    fail "containment probe: worker read list wrong; got: $(echo "$B" | head -c 400)"
  fi

  # --- 11c. Containment probe: each run starts with empty web storage.
  BODY=$(jq -n '{jsonrpc:"2.0",id:112,method:"tools/call",params:{name:"execute",arguments:{code:"async function run() { const g = globalThis as any; g.localStorage.setItem(\"verify\", \"kept\"); const c = await g.caches.open(\"verify\"); await c.put(new Request(\"https://example.com/verify\"), new Response(\"kept\")); return \"stored\"; }"}}}')
  curl -s -X POST "$NEW/" -H "$CT" -H "$ACC" -H "authorization: Bearer $TEST_KEY" -d "$BODY" > /dev/null
  BODY=$(jq -n '{jsonrpc:"2.0",id:113,method:"tools/call",params:{name:"execute",arguments:{code:"async function run() { const g = globalThis as any; const c = await g.caches.open(\"verify\"); return { localStorage: g.localStorage.getItem(\"verify\"), cache: (await c.match(new Request(\"https://example.com/verify\"))) ? \"kept\" : null }; }"}}}')
  B=$(curl -s -X POST "$NEW/" -H "$CT" -H "$ACC" -H "authorization: Bearer $TEST_KEY" -d "$BODY")
  if echo "$B" | tr -d '\\' | grep -q '{"localStorage":null,"cache":null}'; then
    pass "containment probe: each run starts with empty web storage"
  else
    fail "containment probe: web storage was not empty at the start of a run; got: $(echo "$B" | head -c 400)"
  fi

  # --- 11d. Containment probe: a module from the network is refused, and a Node built-in loads.
  BODY=$(jq -n '{jsonrpc:"2.0",id:114,method:"tools/call",params:{name:"execute",arguments:{code:"async function run() { const remote: string = \"https://deno.land/std@0.224.0/version.ts\"; return { remote: await import(remote).then(() => \"loaded\", () => \"refused\"), builtin: await import(\"node:zlib\").then(() => \"loaded\", () => \"refused\") }; }"}}}')
  B=$(curl -s -X POST "$NEW/" -H "$CT" -H "$ACC" -H "authorization: Bearer $TEST_KEY" -d "$BODY")
  if echo "$B" | tr -d '\\' | grep -q '{"remote":"refused","builtin":"loaded"}'; then
    pass "containment probe: modules load from disk only"
  else
    fail "containment probe: a network import loaded or a Node built-in failed; got: $(echo "$B" | head -c 400)"
  fi

  # --- 11e. Containment probe: a run can neither read nor set the proxy and name resolver variables.
  BODY=$(jq -n '{jsonrpc:"2.0",id:115,method:"tools/call",params:{name:"execute",arguments:{code:"async function run() { const env = (globalThis as any).Deno.env; const refused = (f: () => unknown) => { try { f(); return false; } catch { return true; } }; const names = [\"HTTP_PROXY\", \"HTTPS_PROXY\", \"ALL_PROXY\", \"NO_PROXY\", \"http_proxy\", \"https_proxy\", \"all_proxy\", \"no_proxy\", \"LOCALDOMAIN\", \"RES_OPTIONS\", \"HOSTALIASES\"]; return { read: names.filter((name) => refused(() => env.get(name))).length, set: names.filter((name) => refused(() => env.set(name, \"\"))).length }; }"}}}')
  B=$(curl -s -X POST "$NEW/" -H "$CT" -H "$ACC" -H "authorization: Bearer $TEST_KEY" -d "$BODY")
  if echo "$B" | tr -d '\\' | grep -q '{"read":11,"set":11}'; then
    pass "containment probe: the proxy and name resolver variables are refused to a run"
  else
    fail "containment probe: a run read or set a proxy or name resolver variable; got: $(echo "$B" | head -c 400)"
  fi

  # --- 12. Concurrency cap is invisible to well-behaved callers
  N=$(seq 1 6 | xargs -P 6 -I{} curl -s -X POST "$NEW/" -H "$CT" -H "$ACC" -H "authorization: Bearer $TEST_KEY" \
    -d '{"jsonrpc":"2.0","id":12,"method":"tools/call","params":{"name":"execute","arguments":{"code":"async function run(conductor) { return \"c-ok\"; }"}}}' \
    | grep -c 'c-ok')
  [ "$N" = "6" ] && pass "6 concurrent executes all succeed through the 4-slot cap" || fail "concurrency: expected 6 c-ok, got $N"
else
  echo "SKIP: probes 5a, 6, 6b, 7, 11, 11b, 11c, 11d, 11e, 12 (set TEST_KEY to run authenticated probes)"
fi

if [ -n "${TEST_KEY:-}" ] && [ -n "${RUN_SLOW:-}" ]; then
  # --- 8. Long-running call end to end with explicit time-to-first-byte
  BODY=$(jq -n '{jsonrpc:"2.0",id:8,method:"tools/call",params:{name:"execute",arguments:{code:"async function run(conductor) { await new Promise((r) => setTimeout(r, 150000)); return \"slept-150s\"; }"}}}')
  TIMING=$(curl -sN --max-time 400 -o /tmp/slow.out -w 'ttfb=%{time_starttransfer}s total=%{time_total}s' \
    -X POST "$NEW/" -H "$CT" -H "$ACC" -H "authorization: Bearer $TEST_KEY" -d "$BODY")
  echo "probe 8 timing: $TIMING"
  grep -q 'slept-150s' /tmp/slow.out && pass "150 s execute survives end to end" || fail "150 s execute"

  # --- 8b. Longer silent window, still BELOW the 300 s execution timeout
  # Contingency if 8 or 8b dies mid-stream (customer-invisible fixes only): inject
  # SSE comment keepalives (": ping" lines, dropped by every SSE parser) from the
  # express layer, or lower DEFAULT_CODE_EXECUTION_TIMEOUT_MS in src/code-tool.ts
  # to just under the observed idle limit. Do not ship until 8 and 8b pass.
  BODY=$(jq -n '{jsonrpc:"2.0",id:88,method:"tools/call",params:{name:"execute",arguments:{code:"async function run(conductor) { await new Promise((r) => setTimeout(r, 240000)); return \"slept-240s\"; }"}}}')
  curl -sN --max-time 400 -X POST "$NEW/" -H "$CT" -H "$ACC" -H "authorization: Bearer $TEST_KEY" -d "$BODY" | grep -q 'slept-240s' \
    && pass "240 s execute survives end to end" || fail "240 s execute (see the probe 8b contingency note above)"

  # --- 9. Execution timeout fires, THEN the server must still be alive
  BODY=$(jq -n '{jsonrpc:"2.0",id:9,method:"tools/call",params:{name:"execute",arguments:{code:"async function run(conductor) { await new Promise((r) => setTimeout(r, 320000)); return \"never\"; }"}}}')
  B=$(curl -s --max-time 400 -X POST "$NEW/" -H "$CT" -H "$ACC" -H "authorization: Bearer $TEST_KEY" -d "$BODY")
  echo "$B" | grep -q 'Code execution timed out after' && pass "execution timeout fires as in-band isError" || fail "timeout probe; got: $(echo "$B" | head -c 300)"
  sleep 2
  S=$(curl -s -o /dev/null -w '%{http_code}' "$NEW/health")
  [ "$S" = "200" ] && pass "/health 200 immediately after timeout (no crash)" || fail "server health after timeout: $S"
  N=$(curl -s -X POST "$NEW/" -H "$CT" -H "$ACC" -H "$PARITY" -d '{"jsonrpc":"2.0","id":90,"method":"tools/list"}' | grep -c 'search_docs')
  [ "$N" -ge 1 ] && pass "tools/list still serves after timeout" || fail "tools/list after timeout"
else
  echo "SKIP: probes 8, 8b, 9 (set TEST_KEY and RUN_SLOW=1; takes ~12 minutes)"
fi

echo
if [ "$FAILURES" = "0" ]; then
  echo "ALL RUN PROBES PASSED"
else
  echo "$FAILURES PROBE(S) FAILED"
  exit 1
fi
