#!/bin/sh
set -eu
node build.mjs
(cd public && zip -q -j -FS lettes-kit.zip *.svg *.woff2 *.txt palette.json book.webp ../brand.md)
mkdir -p .brand-build/public
cp -R public/. .brand-build/public/
cp public/brand/index.html .brand-build/public/index.html
cp vercel.json .brand-build/
