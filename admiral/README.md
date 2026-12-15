# Admiral website: 0.20.0 public preview

Updated 2026-12-15 for Linux / Steam Deck, Windows, Apple Silicon Mac and Intel Mac. All ten public archive/checksum links and uploaded hashes are verified in release/public-0.20.0-verification.json. Deploy only the contents of this directory to the personal website repository's admiral/ folder; preserve its homepage and other files.

## Release inventory

site-config.js and the four static HTML pages use the same 0.20.0 filenames and decimal download sizes: Linux 901 MB (901,175,672 bytes), Windows 813 MB (812,570,093), Apple Silicon 812 MB (812,393,275), Intel Mac 814 MB (814,439,547), and Linux third-party sources 512 MB (511,571,684). The source archive does not contain game code or artwork. Public release: https://github.com/sungminparkecon/sungminparkecon.github.io/releases/tag/v0.20.0.

## Historical battle summaries

The four pages include nine concise historical summaries, in campaign order from Okpo (1592) to Noryang (1598), with links to Korean institutional historical accounts. Danghangpo is explicitly the second battle (1594); Chilcheonnyang identifies Won Gyun’s command while Yi was dismissed. Historical ship counts are not game roster counts. Summaries use years to avoid conflating lunar and Gregorian dates and do not quote disputed casualty totals. The section and navigation work without JavaScript.

## Screenshots and gameplay copy

English is the default. Korean, Traditional Chinese and Japanese pages synchronize downloads, mechanics, captions and accessibility text. Static links remain usable without JavaScript. The strategy section explains broadside positioning, supporting fire, channels, boarding decisions and fleet preservation. Wreckage is one tactical consideration; numerical rules remain in the release notes and Battle Guide.

The gallery contains three unretouched 1920×1080 English native Linux GPU captures from 0.20.0: the normal Myeongnyang opening, turn-six Okpo wreckage after ordinary engine Auto Play, and an opening story card. Dev mode unlocks chapters only; ship positions, classes, ranks, fog, readiness and battle stats are unedited. No player saves were used. The screenshot provenance file records source images, hashes, renderer and camera. Originals and battle state records are preserved under ~/Games/Admiral/build/website-shots-0.20.0/. Older screenshots remain preserved but are not selected in the gallery.

## Verification and limits

Check all four languages at mobile and desktop widths, gallery selection and static/dynamic link parity. tools/package_website.py validates references and regenerates the manifest, website ZIP and checksum. Compare deployed files with the local manifest after Pages completes.

Windows startup checks use Wine; Mac checks use hosted macOS runners. Macs use Tk and ad-hoc signatures without Apple notarization. Physical-device/controller/audio/suspend validation remains open. The release notes retain the known full-suite regression findings; package checks do not establish a clean gameplay suite or physical-device acceptance.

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

## Painted battle slideshow

The nine historical summaries appear in one manually controlled panel, with previous/next buttons, a battle selector, keyboard arrows and localized status announcements. There is no autoplay. Each battle uses an existing approved game painting, re-encoded without cropping; asset provenance is in assets/battles/provenance.json. Without JavaScript the panel remains horizontally scrollable. Sources and all four languages remain synchronized.
