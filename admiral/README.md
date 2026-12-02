# Admiral website — GitHub Pages

A standalone static website: no build step, backend, analytics, cookies or external fonts.

## Publish under the existing personal site

Target: https://sungminparkecon.github.io/admiral/index.html

Repository: `sungminparkecon/sungminparkecon.github.io`, branch `main`.

Copy **the contents of this folder** into the repository's `admiral/` directory, then commit and push that directory. Keep the existing root `index.html` and other website files intact. The current Pages deployment serves the new directory; no new repository or DNS changes are needed. All page assets use relative paths.

Do not place `.nojekyll` at the website root or change its Pages settings for this subpage. The copy inside `admiral/` is harmless. The game source repository stays separate.

## Publish the downloads

Create a GitHub Release **in the website repository**, tagged `v0.4.5`. Attach:

- `admiral-0.4.5-windows-x86_64.zip` and its `.sha256` file, from the game's `dist/` directory.
- `admiral-steam-deck.tar.gz` and its `.sha256` file, also from `dist/`.

Keep those large archives out of the website's Git history. `site-config.js` explicitly selects the personal website repository for download links; `/admiral/` is a folder, not a repository. Publish the Release before sharing the page; the site does not query GitHub to verify that the files are present.

For a custom domain, set `repository` in `site-config.js` to `YOUR-USERNAME/YOUR-WEBSITE-REPOSITORY`. You can also set it explicitly before deployment. Update `releaseTag` and filenames for future versions, along with the displayed version and release notes in `index.html`.

Local previews use the same configured release links. The preparation tools do not upload releases.

The macOS build kit is source/build material, not a playable Mac download, so it is not offered on this site. Windows is labeled preview; physical Deck testing remains pending. Complete the distribution review and platform checks recorded in the game repository's `release/itch/README.md` before public distribution.

## Preview and edit

Open `index.html` directly, or run `python3 -m http.server 8000 --directory release/website` from the game repository and visit `http://localhost:8000`. Edit copy in `index.html`, appearance in `style.css`, and release settings in `site-config.js`.

The gallery works with mouse, touch and keyboard. Each full-size screenshot opens separately. Installation questions use native HTML disclosure controls. With JavaScript disabled, the initial screenshot, content and installation notes remain readable; automatic download URLs and gallery selection require JavaScript.

Website artwork is from the approved game title painting. Screenshots are actual English Linux GPU captures, staged with game rules. The included Nanum Myeongjo font retains its SIL Open Font License in `assets/Nanum-OFL.txt`.

No webpage publication, DNS changes, repository creation or game uploads were performed.

© 2026 Sungmin Park. All rights reserved, except the font's separately licensed terms.
