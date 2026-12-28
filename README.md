# ReLife: The Realm Between

A no-build, browser-based fantasy life-simulation RPG. This project uses plain HTML, CSS and JavaScript, so there is no npm install, bundler or server-side runtime required.

## Run locally

1. Extract the ZIP.
2. Open `index.html` in a modern browser to try the core game.
3. For install/offline support, run the folder from a local static server (service workers do not run from `file://`). For example, in VS Code use the Live Server extension.

## Upload to GitHub Pages

1. Open your repository: `https://github.com/lunex-core/ReLife`.
2. Upload **the contents of this folder** to the repository root. `index.html` must be at the root, not nested inside another `ReLife` or `ReLife-Phase-1` folder.
3. Keep your existing `.github/workflows/static.yml` workflow if it already deploys the `main` branch. If GitHub Pages is configured for a different branch/folder, keep that configuration consistent.
4. Commit the upload, then open the repository's **Actions** tab and wait for the Pages deployment workflow to complete.
5. Visit `https://lunex-core.github.io/ReLife/` and hard-refresh if an older version is cached.

## Included gameplay

- Five explorable realms with three quests each.
- Free-explore and chapter-path quest modes.
- Lessons, answer checks, XP, levels and adaptive difficulty.
- Character naming, outfit selection, guide selection and Lumi companion panel.
- World atlas, realm map, adventure exploration, guide help and learning paths.
- Rewards, inventory, journal, local save, save export/import and reset.
- Optional manual Supabase backup module. Cloud backup is not configured by default.
- Responsive layout, web app manifest and service-worker caching for static assets.

## Saves and privacy

Progress is stored locally in the browser using `localStorage`. It does not automatically sync between devices. Use **Journal & saves → Export save** before clearing browser data or replacing a save. Import the JSON backup on another device to continue there. The optional cloud-save screen requires your own Supabase project and public anon key; never put a service-role key in browser code.

## Important boundaries

- This is a functional client-side game project, not a hosted multiplayer service.
- There is no account system, real-time multiplayer, server database, AI guide service or payment system included.
- The guide uses preset offline responses.
- A local static server or GitHub Pages is needed for service-worker/PWA behavior. Opening `index.html` directly still runs the core game, but service-worker caching is disabled in `file://` mode.

## Project structure

```text
ReLife/
├── index.html
├── style.css
├── data.js
├── game.js
├── phase11.js
├── world-selection.css
├── expedition.js
├── realm-map.css
├── realm-map.js
├── guide-chat.css
├── guide-chat.js
├── cloud.js
├── rewards.css
├── rewards.js
├── learning-paths.css
├── learning-paths.js
├── adventure.css
├── adventure.js
├── manifest.webmanifest
├── sw.js
├── README.md
└── assets/
    ├── aveline-lumi.webp
    ├── everlight-plaza.webp
    ├── aveline-customization-reference.png
    └── everlight-city-reference.png
```

## Living World Systems update

The **Enter World ✧** navigation button opens an immersive, playable scene. Move Aveline with WASD or the arrow keys (or the on-screen directional controls), approach the residents and landmarks, then press **E · Interact**. Click a landmark to approach it. The update includes branching resident conversations, persistent trust and story stages, a shared inventory/XP reward loop, a community noticeboard, discoveries, a daily festival event, and a story journal. Progress is stored with the existing local ReLife save in this browser.

This is a lightweight 2D browser RPG scene using the included Everlight Plaza artwork as its environment, not a full 3D engine or online multiplayer world. The five realm selector currently changes resident/story content while reusing the available plaza illustration; additional unique realm art can be integrated in a later asset pass.
