# Lettes

Independent English-language concept for a reading club. The guide, landing page and app share the same book mockup, fonts and SVG assets. See brand.md for production notes.

Run sh build-brand.sh after editing build.mjs, the app files or assets. This regenerates the HTML, SVG board and ZIP and stages the standalone guide in .brand-build. Preview with python3 -m http.server 4181 --directory public and visit /, /brand/ or /app/. The repository root and .brand-build are deployed to separate Vercel projects.

The demo uses fictional comments. Local storage holds notes and saved lines on the current device. Membership links lead to Lettes. No account, API keys or backend are required.
