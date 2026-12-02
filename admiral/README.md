# Admiral website — GitHub Pages

A standalone static website: no build step, backend, analytics, cookies or external fonts.

## Publish under the existing personal site

Target: https://sungminparkecon.github.io/admiral/index.html

Repository: `sungminparkecon/sungminparkecon.github.io`, branch `main`.

Copy **the contents of this folder** into the repository's `admiral/` directory, then commit and push that directory. Keep the existing root `index.html` and other website files intact. The current Pages deployment serves the new directory; no new repository or DNS changes are needed. All page assets use relative paths.

Do not place `.nojekyll` at the website root or change its Pages settings for this subpage. The copy inside `admiral/` is harmless. The game source repository stays separate.

## Publish the downloads

Create a GitHub Release **in the website repository**, tagged `v0.5.1`. Attach:

- `admiral-0.5.1-windows-x86_64.zip` and its `.sha256` file, from the game's `dist/` directory.
- `admiral-steam-deck.tar.gz` and its `.sha256` file, also from `dist/`.

Keep those large archives out of the website's Git history. `site-config.js` explicitly selects the personal website repository for download links; `/admiral/` is a folder, not a repository. Publish the Release before sharing the page; the site does not query GitHub to verify that the files are present.

For a custom domain, set `repository` in `site-config.js` to `YOUR-USERNAME/YOUR-WEBSITE-REPOSITORY`. You can also set it explicitly before deployment. Update `releaseTag`, filenames and compressed archive sizes (`windowsBytes` / `linuxBytes`) for future versions, along with the displayed version and release notes in `index.html`.

Local previews use the same configured release links. The preparation tools do not upload releases.

The macOS build kit is source/build material, not a playable Mac download, so it is not offered on this site. Windows is labeled preview; physical Deck testing remains pending. Complete the distribution review and platform checks recorded in the game repository's `release/itch/README.md` before public distribution.

## Preview and edit

Open `index.html` directly, or run `python3 -m http.server 8000 --directory release/website` from the game repository and visit `http://localhost:8000`. Edit copy in `index.html`, appearance in `style.css`, and release settings in `site-config.js`.

The gallery works with mouse, touch and keyboard. Each full-size screenshot opens separately. The minimal page introduces Admiral as a passion project, shows three selectable screenshots, and offers downloads. Computer requirements and installation/project notes use native HTML disclosure controls. With JavaScript disabled, the initial screenshot, content and installation notes remain readable; automatic download URLs and gallery selection require JavaScript.

Website artwork is from the approved game title painting. Screenshots are actual English Linux GPU captures, staged with game rules. The included Nanum Myeongjo font retains its SIL Open Font License in `assets/Nanum-OFL.txt`.

No webpage publication, DNS changes, repository creation or game uploads were performed.

© 2026 Sungmin Park. All rights reserved, except the font's separately licensed terms.

## Requirements evidence

The requirements disclosure lists provisional hardware targets, not benchmark-certified minimums: dual-core/4 GB RAM minimum and modern quad-core/8 GB recommended. Low-end CPU/RAM validation remains outstanding. The 960×660 usable-area minimum is enforced by the game; 1080p is a presentation recommendation. Four GB of free storage allows download/extraction headroom: the current portable Linux archive extracts to approximately 1.09 GiB, and the Windows v0.5.1 ZIP to approximately 0.72 GiB. SSD use is a loading-time recommendation.

Windows 10/11 is a proposed platform target, not a native validation claim. The bundled Python 3.13 supports these OS versions ([official documentation](https://docs.python.org/3.13/using/windows.html)); that dependency support does not validate the complete game. Linux acceleration needs supported X11/XWayland and hardware OpenGL; Tk fallback remains available. See `docs/DESKTOP_BUILDS.md` and `docs/GPU_MIGRATION.md` in the game repository for validation limits.

Download buttons show rounded decimal MB (1 MB = 1,000,000 bytes), using the configured release’s inventory: v0.5.1 Windows 705,345,045 bytes and Linux 906,361,881 bytes. Both archives and adjacent SHA-256 files were checked against `release/release-0.5.1.json` before upload preparation.
