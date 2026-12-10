# Admiral website: Windows, Linux and Mac 0.9.3 preview

Prepared locally 2026-12-11. The user selected an updated public preview.
**Upload and verify the 0.9.3 release assets before deploying these website files.**
All platform packages are built and validated within the documented limits. Public verification
is recorded in `../github-0.9.3-public-verification.json`; deployment status is
recorded separately in the project handoff.

## Publication order

1. In `sungminparkecon/sungminparkecon.github.io`, prepare a GitHub prerelease tagged
   `v0.9.3` using `../github-release-0.9.3.md`. Do not put proprietary game source
   in this public repository.
2. Upload the ten platform archive/checksum files listed in `../release-0.9.3.json`.
   Include matching third-party library sources and both Mac architectures.
   Verify uploaded bytes and checksums before deploying download links.
3. Publish the prerelease when the author chooses. Confirm all ten direct asset
   links work. Check actual release visibility before deployment.
4. Copy this directory's contents into the personal-site repository's `admiral/`
   folder, preserving its root homepage and other files. Review, commit and push
   that folder when authorized. Do not change Pages settings or root `.nojekyll`.
5. Verify the deployed all four localized HTML pages, download links, gallery and hashes.

Target: https://sungminparkecon.github.io/admiral/index.html
Local deployment checkout: `/home/sungmin/Dropbox/sungminparkecon.github.io/admiral/`.
The prepared ZIP is `~/Games/Admiral/dist/admiral-0.9.3-website.zip` with an adjacent
SHA-256 file. `python3 tools/package_website.py` validates local references and
refreshes the manifest and archive. Older ZIPs in `release/` are historical.

## Version and platform handling

`site-config.js` selects the personal website repository explicitly; `/admiral/`
is a folder, not the public download repository. Linux and its sources use
v0.9.3. Windows also uses v0.9.3, with its own filename, size and visible
version label. JavaScript and static HTML agree, including when JS is disabled.
Windows is built with Windows Python under Wine and uses Tk rendering.
Mac downloads are separate Apple Silicon and Intel apps, built and checked on hosted macOS 15 runners. They use Tk and are ad-hoc signed, without Developer ID signing or Apple notarization.

Linux compressed size is 811,238,511 bytes (811 MB); third-party sources are
511,571,682 bytes (512 MB). Windows is 717,084,665 bytes (717 MB), from the current
release inventory. Mac Apple Silicon is 716,744,777 bytes (717 MB), and Intel is 718,792,869 bytes (719 MB). These are decimal download sizes.

## Screenshots and copy

English is the default. `ko.html`, `zh-Hant.html` and `ja.html` provide Korean, Traditional Chinese and Japanese. All four pages link to each other and declare their language alternatives. Keep metadata,
accessibility text, captions and dynamic labels synchronized. No external fonts,
analytics, cookies or runtime GitHub queries are used.

The selected images are native 1920×1080 English Linux GPU captures of 0.9.3.
Myeongnyang now shows the normal authored opening with normal fog; Dev mode only
unlocks the chapter. It is a fresh chapter, not a carried veteran fleet. Okpo
shows turn five after ordinary engine Auto Play; the story card is unmodified.
No ship positions, classes, readiness or battle stats were edited for these shots.
`assets/screenshot-provenance.json` records hashes, camera and renderer. Original
PNGs and state records are in `~/Games/Admiral/build/website-shots-0.9.3/`.
Older 0.7.0 images remain preserved, but are not selected by the gallery.

Keep the approved title painting and font licence. Report provisional CPU/RAM
requirements as targets, not measured minimums. Four GB free space provides
extraction headroom; the Linux package contains about 1.11 GB of files. Physical
Deck, native Windows hardware, physical Mac, clean-machine Linux and human campaign balance remain
open. Source and prior packaged Linux validation are documented separately.

## Editorial style

Apply the author’s academic writing preferences to website prose: direct, concrete
explanation with natural sentence variety, clear progression and no redundant
summaries or catchy compressed contrasts. Avoid em dashes and en dashes; choose
ordinary punctuation or write the relationship explicitly. Screenshot captions
describe the scene; technical capture details belong in provenance records.
The Myeongnyang caption begins “Battle of Myeongnyang. Yi leads”. Keep the initial
caption, gallery selection text and both languages synchronized.

## Platform icons

The download buttons use locally hosted Windows, Linux and Apple icons from Simple Icons 11.15.0. Sources, original SVG hashes, license and disclaimer are in `assets/platforms/`. They identify the downloads and are hidden from screen readers because the adjacent labels already name each platform. Both static HTML and JavaScript retain the icons.
