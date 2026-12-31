#!/bin/sh
set -eu
mkdir -p .brand-build/public
cp -R public/. .brand-build/public/
cp public/brand/index.html .brand-build/public/index.html
cp vercel.json .brand-build/
