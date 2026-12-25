#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
deps=qa/local/tools
if [ ! -x "$deps/node_modules/.bin/esbuild" ]; then
  mkdir -p "$deps"
  npm install --prefix "$deps" --ignore-scripts --no-fund --no-audit three@0.180.0 esbuild@0.25.12
fi
cp "$deps/node_modules/three/LICENSE" public/vendor/three-LICENSE.txt
NODE_PATH="$PWD/$deps/node_modules" "$deps/node_modules/.bin/esbuild" sculpt/space.js --format=iife --bundle --minify --target=es2020 --outfile=public/space.js
