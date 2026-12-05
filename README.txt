WEB//RUNNER 3D v7.4 — GitHub Pages edition

QUICK DEPLOY (no build required):
1. Extract this ZIP. Upload index.html, game.js, assets/ and .nojekyll into your repository root (not a nested folder).
2. In Settings > Pages, select Deploy from a branch > main > /(root), then Save.
3. Once deployment succeeds, open https://rbcosmos.github.io/spooderman/ and press Ctrl+F5.

The quick deploy uses Three.js 0.170.0 from jsDelivr. If you prefer not to rely on a CDN, the separate deploy-pages.yml file is an optional GitHub Actions workflow. Place it at .github/workflows/deploy-pages.yml and change Settings > Pages > Source to GitHub Actions. Run the workflow. It installs pinned Three.js and includes all required modules in the published site. Do not use both deployment methods simultaneously.

Local test: run python -m http.server 8000 in the extracted directory and visit http://localhost:8000/. Do not double click index.html because module loading and GLB requests require HTTP(S).

Original embedded Spider-Man model extracted without modification; original game logic and animations retained. The source game's author/license credit remains inside the game.
