RELIFE — PHASE 10: COOL-BLUE VISUAL FOUNDATION
=============================================

This update refreshes the existing no-build HTML/CSS/JavaScript game while preserving the Phase 9 gameplay modules and local save key.

FILES
- index.html
- style.css
- game.js
- data.js
- expedition.js
- realm-map.js / realm-map.css
- guide-chat.js / guide-chat.css
- cloud.js
- rewards.js / rewards.css
- learning-paths.js / learning-paths.css
- adventure.js / adventure.css
- cloud-setup.sql

WHAT'S NEW
- ReLife visual foundation inspired by the approved cool-blue homepage: sky blue, lush greens, cream, deep navy/teal panels, champagne-gold borders and natural floral accents.
- New responsive hero scene and navigation.
- Redesigned world portal cards and quest panels.
- New in-page Aveline character profile with outfit selection, progress stats and Lumi companion panel.
- Existing worlds, quests, XP, adaptive difficulty, rewards, journal, local save/import/export, optional manual Supabase backup, learning paths, map and adventure systems retained.

UPLOAD TO GITHUB PAGES
1. Download and extract this ZIP.
2. In https://github.com/lunex-core/ReLife, upload/replace the files at the repository root (not inside the old nested ReLife-Phase-1 folder).
3. Keep .github/workflows/static.yml unchanged.
4. Commit the changes to the branch used by GitHub Pages.
5. Wait for the Pages workflow to finish, then refresh the live site.

IMPORTANT
- Export a save backup from Journal & saves before replacing files.
- Local progress remains under the existing relife-v2 browser storage key.
- Cloud backup remains optional and manual. Never enter a Supabase service-role key in the website.
- The hero and character art in this phase are CSS/emoji placeholders, not final illustrated game assets. The visual system and functional prototype are in place for the next art-integration phase.


PHASE 11 — WORLD ATLAS
- Adds a dedicated Worlds navigation tab and World Atlas screen.
- Presents all five existing realms with unique region descriptions, cool-blue landscape panels, skill tags, visited status, quest progress bars and enter/continue buttons.
- All realms remain accessible from the start.
- Existing save data, quest progression, rewards and other modules are retained.
- New files: phase11.js and world-selection.css.

UPLOAD
Upload the contents of this ZIP to the repository root and replace matching files. Keep the existing .github/workflows/static.yml workflow in the repository.
