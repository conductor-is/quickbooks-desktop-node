# Dockerfile for the package's HTTP server, which Conductor runs as the
# private code runner behind the `execute` tool on https://mcp.conductor.is/
#
# Render runs this image with --transport=http as conductor-code-runner (see
# render.yaml in the conductor repo). It has no public hostname: conductor-api
# relays each `execute` call to it over Render's private network with the
# caller's key in the Authorization header. The package's stdio transport is
# only a bridge to https://mcp.conductor.is/ (src/bridge.ts), so the container
# is never run over stdio.
#
# To build the image locally:
#   docker build -f packages/mcp-server/Dockerfile -t conductor-node-mcp:local .
#
# To run the image:
#   docker run -p 3000:3000 conductor-node-mcp:local --transport=http --port=3000
#
# For a full list of options:
#   docker run conductor-node-mcp:local --help

# Build stage
FROM node:24-alpine AS builder

# Install bash for build script. git is no longer needed by any dependency (the
# Deno worker fork is vendored under src/deno-http-worker) but is kept so a
# future git-pinned package cannot break the image build.
RUN apk add --no-cache bash openssl git

# Set working directory
WORKDIR /build

# Copy entire repository
COPY . .

# Install all dependencies and build everything
RUN yarn install --frozen-lockfile && \
    yarn build && \
    # Remove the symlink to the SDK so it doesn't interfere with the explicit COPY below
    rm -Rf packages/mcp-server/node_modules/conductor-node

# Runtime stage. Deno 2.9.8 (released 2026-10-21) distrusts the compromised
# eMudhra CA certificates that 2.7.1 trusted, and the Deno worker that runs
# `execute` code calls api.conductor.is over TLS. The image is built on Alpine
# 3.24; before bumping it, read the new image's /etc/alpine-release and set
# NODE_MIN_VERSION below to the patched Node.js version that release's main
# repository carries. The pinned Deno job in .github/workflows/ci.yml tracks
# this version.
FROM denoland/deno:alpine-2.9.8

# Install node. Node.js 24.24.0, the security release of 2026-12-09,
# includes the fixes of 2026-10-21 and 2026-11-11 and still distrusts the
# compromised eMudhra CA certificates. The pin is a minimum, not an exact
# version, because Alpine removes superseded package versions and an exact pin
# would break the next build. apk fails the build when the release offers
# nothing at or above the minimum, and the node check after it fails the build
# if the installed version is below it. Docker reuses this layer from its build
# cache until the step changes, so a newer Node.js in Alpine's repository does
# not reach the image by itself. Raise NODE_MIN_VERSION to each new Node.js
# security release: the changed value is what makes the next build install it.
# Alpine's Node.js loads the system's OpenSSL, zlib, and musl. The base image
# already has them, and a plain apk add leaves an installed package at its
# version even when the repository has a newer one. --upgrade moves them (the
# packages nodejs depends on) to the repository's versions whenever this
# step runs, so they follow each raise of the minimum.
# npm is left out because nothing uses it at run time.
ARG NODE_MIN_VERSION=24.24.0
RUN apk add --no-cache --upgrade "nodejs>=${NODE_MIN_VERSION}-r0" && \
    node -e 'const [min, cur] = [process.argv[1], process.versions.node].map((v) => v.split(".").map(Number)); for (let i = 0; i < 3; i++) { if (cur[i] === min[i]) continue; if (cur[i] < min[i]) { console.error(`Node.js ${process.versions.node} is below the minimum ${process.argv[1]}`); process.exit(1); } break; } console.log(`Node.js ${process.versions.node} satisfies the minimum ${process.argv[1]}`);' "${NODE_MIN_VERSION}"

ENV LD_LIBRARY_PATH=/usr/lib:/usr/local/lib

# Add non-root user
RUN addgroup -g 1001 -S nodejs && adduser -S nodejs -u 1001

# Set working directory
WORKDIR /app

# Copy the built mcp-server dist directory
COPY --from=builder /build/packages/mcp-server/dist ./

# Copy node_modules from mcp-server (includes all production deps)
COPY --from=builder /build/packages/mcp-server/node_modules ./node_modules

# Copy the built conductor-node into node_modules
COPY --from=builder /build/dist ./node_modules/conductor-node

# Pinned MCP instructions snapshot, served verbatim at initialize
# via --custom-instructions-path (see src/instructions.ts).
COPY --from=builder /build/packages/mcp-server/instructions.md ./instructions.md

# Change ownership to nodejs user
RUN chown -R nodejs:nodejs /app
RUN chown -R nodejs:nodejs /deno-dir

# Switch to non-root user
USER nodejs

# Pass --transport=http --port=<port> as the command (Render does); without
# arguments the entrypoint falls back to the stdio bridge, which needs
# CONDUCTOR_SECRET_KEY and is not what this image is for.

# Set the entrypoint to the MCP server
ENTRYPOINT ["node", "index.js"]

# Allow passing arguments to the MCP server
CMD []
