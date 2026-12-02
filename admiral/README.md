# Admiral website — GitHub Pages

A standalone static website: no build step, backend, analytics, cookies or external fonts.

## Publish under the existing personal site

Target: https://sungminparkecon.github.io/admiral/index.html

Repository: `sungminparkecon/sungminparkecon.github.io`, branch `main`.

Copy **the contents of this folder** into the repository's `admiral/` directory, then commit and push that directory. Keep the existing root `index.html` and other website files intact. The current Pages deployment serves the new directory; no new repository or DNS changes are needed. All page assets use relative paths.

Do not place `.nojekyll` at the website root or change its Pages settings for this subpage. The copy inside `admiral/` is harmless. The game source repository stays separate.

## Published downloads

The public preview [v0.7.0](https://github.com/sungminparkecon/sungminparkecon.github.io/releases/tag/v0.7.0) is published. All six uploaded asset sizes and GitHub SHA-256 digests were verified against the local release files on 2026-12-03:

- `admiral-0.7.0-windows-x86_64.zip` and its `.sha256` file, from the game's `dist/` directory.
- `admiral-0.7.0-linux-x86_64.tar.gz` and its `.sha256` file, also from `dist/`.
- `admiral-0.7.0-linux-third-party-sources.tar.gz` and its `.sha256` file, also from `dist/`. This matching source archive must accompany the Linux download.

Keep those large archives out of the website's Git history. `site-config.js` explicitly selects the personal website repository for download links; `/admiral/` is a folder, not a repository. The page links directly to the verified assets; it does not query GitHub at runtime.

For a custom domain, set `repository` in `site-config.js` to `YOUR-USERNAME/YOUR-WEBSITE-REPOSITORY`. You can also set it explicitly before deployment. Update `releaseTag`, filenames and compressed archive sizes (`windowsBytes` / `linuxBytes`) for future versions, along with the displayed version and release notes in `index.html`.

Local previews use the same configured release links. The preparation tools do not upload releases.

The macOS build kit is source/build material, not a playable Mac download, so it is not offered on this site. Windows is labeled preview; physical Deck testing remains pending. The repackaging review is recorded in `release/steam/DISTRIBUTION_REVIEW.md`. Publish the matching third-party source archive with the Linux binary. Platform hardware checks remain as described in `release/itch/README.md`.

## Preview and edit

Open `index.html` directly, or run `python3 -m http.server 8000 --directory release/website` from the game repository and visit `http://localhost:8000`. English is the default at `index.html`; `ko.html` is the Korean edition. The header language links work without JavaScript and never redirect based on browser language. Keep both pages, metadata, accessibility labels and gallery captions synchronized. Dynamic download labels follow the page language in `site.js`. Edit copy in both HTML pages, appearance in `style.css`, and release settings in `site-config.js`.

The gallery works with mouse, touch and keyboard. Each full-size screenshot opens separately. The minimal page introduces Admiral as a passion project, shows three selectable screenshots, and offers downloads. Computer requirements and installation/project notes use native HTML disclosure controls. With JavaScript disabled, the initial screenshot, content, installation notes and all three download links remain available. Gallery selection requires JavaScript.

Website artwork is from the approved game title painting. The three screenshots are fresh 0.7.0 English Linux GPU captures, staged with game rules. Myeongnyang opens the gallery with a developer-staged formation at 115% zoom: Yi ahead of the center of a diagonal six-ship line facing southeast, with twenty-one irregularly spaced Japanese ships approaching northwest. The original 7/70 fleet, terrain, ship stats/classes and normal fog are preserved; positions, headings and enemy readiness are staged. Both captions disclose the staging. This is not the normal campaign opening. Reproduce with `python3 tools/stage_myeongnyang_screenshot.py --capture`; source definition, isolated save and captures are in `build/myeongnyang-promotional-diagonal/`. `assets/screenshot-provenance.json` records capture hashes and camera settings. Original candidates and state snapshots are in `build/website-shots-0.7.0/` in the game workspace; `tools/capture_website_screenshots.py` performs the captures. Earlier website screenshots are preserved in `build/website-shots-before-0.7.0/` and the existing web-media collection. The included Nanum Myeongjo font retains its SIL Open Font License in `assets/Nanum-OFL.txt`.

The user published the release. This update verifies its public assets and prepares the website files; the user handles the website push. No DNS changes or repository creation were performed.

© 2026 Sungmin Park. All rights reserved, except the font's separately licensed terms.

## Requirements evidence

The requirements disclosure lists provisional hardware targets, not benchmark-certified minimums: dual-core/4 GB RAM minimum and modern quad-core/8 GB recommended. Low-end CPU/RAM validation remains outstanding. The 960×660 usable-area minimum is enforced by the game; 1080p is a presentation recommendation. Four GB of free storage allows download/extraction headroom: the current portable Linux archive extracts to approximately 0.95 GiB, and the Windows v0.7.0 ZIP to approximately 0.72 GiB. SSD use is a loading-time recommendation.

Windows 10/11 is a proposed platform target, not a native validation claim. The bundled Python 3.13 supports these OS versions ([official documentation](https://docs.python.org/3.13/using/windows.html)); that dependency support does not validate the complete game. Linux acceleration needs supported X11/XWayland and hardware OpenGL; Tk fallback remains available. See `docs/DESKTOP_BUILDS.md` and `docs/GPU_MIGRATION.md` in the game repository for validation limits.

Download buttons show rounded decimal MB (1 MB = 1,000,000 bytes), using the configured release's inventory: v0.7.0 Windows 705,821,592 bytes and Linux 796,637,323 bytes. All three archives and adjacent SHA-256 files were checked against `release/release-0.7.0.json` before upload preparation.

The third-party source download is 492,088,204 bytes (492 MB). It contains 75 exact Debian source versions with patches/build recipes and checksums, no Admiral game source. Linux ships game bytecode; bytecode can still be inspected or decompiled.

Korean editorial choices (2026-12-03): refer to Yi as “이순신 장군” and use “열정 프로젝트” in the creator introduction, as requested by the author. These are website-specific choices.
