#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
export NEXT_PUBLIC_READ_ONLY=1 OMONA_EDGE_BUILD=1 NEXT_TELEMETRY_DISABLED=1 WRANGLER_SEND_METRICS=false FICHAS_NEXT=1
export VERCEL_GIT_COMMIT_SHA=$(git rev-parse HEAD)
export NODE_OPTIONS="--require=$PWD/edge/offline.cjs"
../../node_modules/.bin/next build
node edge/pack.mjs
unset NODE_OPTIONS
node -r tsx/cjs edge/derive.cjs
node edge/check.mjs
cp edge/privado/indice.bin edge/out/assets/indice.bin
if [ -d edge/privado/bloques ]; then cp edge/privado/bloques/*.bin edge/out/assets/; fi
edge/node_modules/.bin/wrangler deploy --dry-run --config edge/wrangler.jsonc