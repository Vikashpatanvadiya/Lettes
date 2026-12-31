# Lettes

Independent English-language concept for a reading club. The guide, landing page and app share the same book mockup, fonts and SVG assets. See brand.md for production notes.

Run sh build-brand.sh after editing build.mjs, the app files or assets. This regenerates the HTML, SVG board and ZIP and stages the standalone guide in .brand-build. Preview with python3 -m http.server 4181 --directory public and visit /, /brand/ or /app/. The repository root and .brand-build are deployed to separate Vercel projects.

The demo uses fictional comments. Local storage holds notes and saved lines on the current device. Membership links lead to Lettes. No account, API keys or backend are required.

Run node build.mjs for website updates. site.mjs contains the page and form, and public/app/demo.mjs adds the interactive reader views to the original guide specimens. Use node build.mjs --figma to prepare the standalone import boards.

The waitlist creates a reviewable request in memory. The reader can copy it for Sara Luz on HelpBnk or open an email draft. The demo never submits a registration or sends a DM automatically. The café photo is an AI-generated campaign concept. Read-aloud uses browser speech synthesis when available.
