#!/usr/bin/env bash
set -eu
mkdir -p public
cp dental.html dental.css dental.js _headers blog.html service-*.html case-studies.html index.html resume.html admin.html assistant.css assistant.js features.js portfolio.js language.js leads.js admin.js tools.js views.js robots.txt sitemap.xml llms.txt 8bce84523abed92e580349dd6a66e4376.txt public/

mkdir -p public/assets
cp assets/gurumohan-headshot.webp public/assets/

cp favicon.ico apple-touch-icon.png public/

# Keep missing discovery documents from falling back to the homepage.
mkdir -p public/.well-known
cp .well-known/404.html public/.well-known/
