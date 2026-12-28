// Conductor smoke test: boots the built package as the hosted server
// (`--transport=http`, exactly as Render runs it), then drives the built
// package's stdio bridge against it with CONDUCTOR_MCP_URL and a fake key:
// initialize, tools/list and an `execute` round-trip, which spawns a real
// Deno worker on the server side. One run proves the http server, Deno on the
// CI version in use (Deno 2.9 moved unix-socket listening under --allow-net,
// which hard-broke execute in conductor-node-mcp@14.23.3) and the bridge end
// to end. Not a jest test: requires a built dist/ and a real Deno binary.
// Usage: cd packages/mcp-server && node tests/execute-smoke.mjs
import { spawn, execSync } from 'node:child_process';
import { createServer } from 'node:net';

console.log('deno:', execSync('deno --version').toString().split('\n')[0]);

const port = await new Promise((resolve, reject) => {
  const probe = createServer();
  probe.on('error', reject);
  probe.listen(0, '127.0.0.1', () => {
    const { port } = probe.address();
    probe.close(() => resolve(port));
  });
});

let done = false;
let bridge;
function fail(message) {
  console.log(`SMOKE FAILED: ${message}`);
  done = true;
  bridge?.kill();
  upstream.kill();
  process.exit(1);
}

const upstream = spawn('node', ['dist/index.js', '--transport=http', `--port=${port}`], {
  // The bridge's fake key would otherwise be probed against api.conductor.is on tools/call and 401.
  env: { ...process.env, CONDUCTOR_MCP_KEY_PROBE: 'off' },
  stdio: ['ignore', 'inherit', 'inherit'],
});
upstream.on('exit', (code) => {
  if (!done) fail(`http server exited early with code ${code}`);
});

for (let attempt = 0; ; attempt++) {
  try {
    const res = await fetch(`http://127.0.0.1:${port}/health`);
    if ((await res.text()) === 'OK') break;
  } catch {
    // not listening yet
  }
  if (attempt >= 100) fail('http server never became healthy');
  await new Promise((r) => setTimeout(r, 100));
}
console.log(`http server healthy on port ${port}`);

bridge = spawn('node', ['dist/index.js'], {
  env: {
    ...process.env,
    CONDUCTOR_SECRET_KEY: 'sk_test_smoke_fake_key',
    CONDUCTOR_MCP_URL: `http://127.0.0.1:${port}/`,
  },
  stdio: ['pipe', 'pipe', 'inherit'],
});

let buf = '';
const pending = new Map();
bridge.stdout.on('data', (d) => {
  buf += d.toString();
  let idx;
  while ((idx = buf.indexOf('\n')) >= 0) {
    const line = buf.slice(0, idx).trim();
    buf = buf.slice(idx + 1);
    if (!line) continue;
    const msg = JSON.parse(line);
    if (msg.id != null && pending.has(msg.id)) pending.get(msg.id)(msg);
  }
});

function rpc(method, params, id) {
  return new Promise((resolve, reject) => {
    pending.set(id, resolve);
    bridge.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n');
    setTimeout(() => reject(new Error(`timeout on ${method}`)), 60000);
  });
}

const init = await rpc(
  'initialize',
  {
    protocolVersion: '2025-03-26',
    capabilities: {},
    clientInfo: { name: 'smoke', version: '0' },
  },
  1,
);
console.log('serverInfo:', JSON.stringify(init.result?.serverInfo ?? init.error));
if (init.result?.serverInfo?.name !== 'conductor_node_api') fail('initialize did not reach the http server');
bridge.stdin.write(JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }) + '\n');

const list = await rpc('tools/list', {}, 2);
const toolNames = (list.result?.tools ?? []).map((t) => t.name);
console.log('tools:', JSON.stringify(toolNames));
if (!toolNames.includes('execute') || !toolNames.includes('search_docs'))
  fail('tools/list is missing a tool');

const call = await rpc(
  'tools/call',
  {
    name: 'execute',
    arguments: { code: 'async function run() { return { smoke: 40 + 2 }; }' },
  },
  3,
);
console.log('execute result:', JSON.stringify(call.result ?? call.error));
const text = call.result?.content?.[0]?.text ?? '';
if (!text.includes('42')) fail('execute did not return 42');

// The worker reads a file in its own folder and is refused the folder above it and a system file.
const reads = await rpc(
  'tools/call',
  {
    name: 'execute',
    arguments: {
      code: `async function run() {
  const can = async (p: string) => (globalThis as any).Deno.stat(p).then(() => true, () => false);
  return { own: await can('./package.json'), parent: await can('../package.json'), system: await can('/etc/hosts') };
}`,
    },
  },
  4,
);
console.log('read list result:', JSON.stringify(reads.result ?? reads.error));
const readsText = reads.result?.content?.[0]?.text ?? '';
if (readsText !== '{"own":true,"parent":false,"system":false}')
  fail('the worker must read its own folder and be refused the folder above it and a system file');

// Each run starts with empty web storage, and modules load from disk only.
await rpc(
  'tools/call',
  {
    name: 'execute',
    arguments: {
      code: `async function run() {
  (globalThis as any).localStorage.setItem('smoke', 'kept');
  const cache = await (globalThis as any).caches.open('smoke');
  await cache.put(new Request('https://example.com/smoke'), new Response('kept'));
  return 'stored';
}`,
    },
  },
  5,
);
const later = await rpc(
  'tools/call',
  {
    name: 'execute',
    arguments: {
      code: `async function run() {
  const cache = await (globalThis as any).caches.open('smoke');
  const remote: string = 'https://deno.land/std@0.224.0/version.ts';
  return {
    localStorage: (globalThis as any).localStorage.getItem('smoke'),
    cache: (await cache.match(new Request('https://example.com/smoke'))) ? 'kept' : null,
    remoteImport: await import(remote).then(() => 'loaded', () => 'refused'),
  };
}`,
    },
  },
  6,
);
console.log('web storage and import result:', JSON.stringify(later.result ?? later.error));
const laterText = later.result?.content?.[0]?.text ?? '';
if (laterText !== '{"localStorage":null,"cache":null,"remoteImport":"refused"}')
  fail('each run must start with empty web storage, and a module from the network must be refused');

// A run can neither read nor set the proxy and name resolver variables, and still sets and reads another.
const deniedEnv = await rpc(
  'tools/call',
  {
    name: 'execute',
    arguments: {
      code: `async function run() {
  const env = (globalThis as any).Deno.env;
  const refused = (f: () => unknown) => { try { f(); return false; } catch { return true; } };
  const names = ['HTTP_PROXY', 'HTTPS_PROXY', 'ALL_PROXY', 'NO_PROXY', 'http_proxy', 'https_proxy', 'all_proxy', 'no_proxy', 'LOCALDOMAIN', 'RES_OPTIONS', 'HOSTALIASES'];
  env.set('SMOKE_OTHER', 'kept');
  return {
    read: names.filter((name) => refused(() => env.get(name))).length,
    set: names.filter((name) => refused(() => env.set(name, ''))).length,
    other: env.get('SMOKE_OTHER'),
  };
}`,
    },
  },
  7,
);
console.log('denied variables result:', JSON.stringify(deniedEnv.result ?? deniedEnv.error));
const deniedEnvText = deniedEnv.result?.content?.[0]?.text ?? '';
if (deniedEnvText !== '{"read":11,"set":11,"other":"kept"}')
  fail(
    'a run must be refused the eleven proxy and name resolver variables, to read and to set, and must still set another',
  );

done = true;
bridge.stdin.end();
const exitTimer = setTimeout(() => fail('bridge did not exit within 5 s after stdin closed'), 5000);
const bridgeExit = await new Promise((resolve) => bridge.on('exit', resolve));
clearTimeout(exitTimer);
upstream.kill();
if (bridgeExit !== 0) fail(`bridge exited with code ${bridgeExit} after stdin closed`);
console.log(
  'SMOKE OK: initialize, tools/list, execute, and the worker checks (read list, web storage, network imports, and denied variables) succeeded through the bridge',
);
process.exit(0);
