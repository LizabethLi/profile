# Asset provenance

Reference: https://msjalal-kernel.framer.website/

Visual design and sample content: Kernel template by MS JALAL. The reconstruction uses independently organized source modules. These assets are retained for visual fidelity; their original licenses and attribution terms continue to apply.

| Local file | Original source |
| --- | --- |
| `public/assets/avatar.jpg` | https://framerusercontent.com/images/wpu8KKAsEo9Krq2okBE9qoK7s9k.jpg?width=240&height=220 |
| `public/assets/tidal.jpg` | https://framerusercontent.com/images/S71qswV1sqcFh2rKImaqkX4apk.jpg?width=1200&height=800 |
| `public/assets/lattice.jpg` | https://framerusercontent.com/images/kkCqXEPfhdWAe03oSzHY3bQSpI4.jpg?width=1200&height=800 |
| `public/assets/patchwork.jpg` | https://framerusercontent.com/images/udmui6VWrqFP4ormZs92X7F1jWw.jpg?width=1200&height=901 |
| `public/assets/beacon.jpg` | https://framerusercontent.com/images/yC9F7kmlEWVCLH0VBZha1meSC68.jpg?width=1200&height=800 |
| `public/assets/inter-regular.woff2` | https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2 |
| `public/assets/inter-medium.woff2` | https://framerusercontent.com/assets/UjlFhCnUjxhNfep4oYBPqnEssyo.woff2 |
| `public/assets/jetbrains-mono-medium.woff2` | https://framerusercontent.com/third-party-assets/fontshare/wf/WAVZNL4Z7TESTS4B4IIRZFODLSPP6FXA/E36Y7HT2GFM2VKF4G73CRBOSSERR73SW/33ZCUAC3GU2QVDMGY6EP3BNWHET5IUK4.woff2 |
| `public/assets/space-grotesk-semibold.woff2` | https://framerusercontent.com/third-party-assets/fontshare/wf/FOIKAJFLDFRPJ452NHBMMHCNDL4FUUBB/5AC3Y6FTG5H7IECKNZVIR7XI64O5YW5S/OB3CIWMGQGGYEGXRXPOVBXWAH4INE6T4.woff2 |

Fonts: Inter (regular and medium), Space Grotesk (semibold), JetBrains Mono (medium). All fonts and images are served locally. The avatar and project imagery are the reference assets.

The heatmap is generated from the original template’s fixed seed (7); it is illustrative and is not a GitHub API response. The Framer mark links to the original platform and can be disabled through content configuration.

## November 2026 personalization

`public/assets/wechat-qr.jpg` is the WeChat official-account QR code supplied by the owner as `IMG_8649.JPG` on 2026-11-25. It is copied byte-for-byte, without cropping, recompression or redrawing, and links to the full-size original from the contact section.

Resume and profile copy is adapted from the owner's supplied CV. The original PDF and telephone number are not shipped. The displayed avatar is a CSS initials fallback; the original avatar and project images are retained as unused template assets. The illustrative heatmap and Framer badge are disabled by default.

## Blog import

The 17 files in `content/posts/` originate from the owner's supplied Markdown articles. Their original filenames and import-time SHA-256 hashes are recorded in `content/posts.json`. Some files have since been edited to restore images and a table from the owner's drafts. Titles come from each file's first H1, and publication dates are entered only when explicitly supplied by the owner.

`public/assets/blog/liz-banner.gif` and `public/assets/blog/google-year.webp` were downloaded from image URLs embedded in the supplied articles. The exact source-to-local mappings are in `content/assets.json`; the files have not been redrawn or recompressed. The Google image was served as WebP even though its original URL path used `mmbiz_jpg`.

On 2026-11-30, the publication banner, follow prompts and generic author introductions were removed from article openings in both languages. `liz-banner.gif` remains as an unused source asset; body screenshots and illustrations remain in place. Article footers now display the original publication and its URL when known. Source-link evidence is recorded in `content/publication-sources.json`.

Sixteen image positions in the imported articles originally contained transparent 1 × 1 SVG placeholders. Twelve positions were restored using original images matched to the owner's drafts. On 2026-11-30, all three ClawNoter screenshot positions were restored from the saved published article, replacing two remaining placeholders and a temporary draft example. The selected screenshots retain the publication's watermark. The RTE architecture comparison was restored as a Markdown table from the original draft, with an English translation.

The 15 recovered image files live in article-specific directories under `public/assets/blog/` and are copied byte-for-byte, including existing annotations, watermarks and redactions. Their source paths, SHA-256 hashes, matching evidence and bilingual alt text are recorded in `content/recovered-assets.json`; the replaced draft example is retained in the provenance history. Both language versions use the same images; screenshots retain their original language. Translation source hashes were updated after synchronizing the changes.

All 16 originally missing positions are now restored (15 images and one table); no known image placeholders remain. `content/import-report.json` reports the current missing images. `IMAGE-RECOVERY.md` records the recovery and the audit of other articles. A ClawNoter cover was also found in the saved collection but was not added to the article's three existing body-image positions.

The bundled Markdown parser is Marked 17.0.5, MIT licensed; see `src/vendor/marked-LICENSE.md`.

## December 2026 open-source showcase

The product cover and screenshot below are copied byte-for-byte from the owner's local project assets. No cropping, editing or recompression was performed. The Clawnoter card reuses the previously recovered `saved-article-example.png` from the owner's article. Full-size images remain available from each card.

| Local file | Project source |
| --- | --- |
| `public/assets/projects/publishing-toolkit.png` | [Markdown Publishing Toolkit product cover](https://github.com/LizabethLi/markdown-to-wechat-converter/blob/main/assets/og-image.png) |
| `public/assets/projects/copy2translate.png` | [Copy2Translate application screenshot](https://github.com/LizabethLi/Copy2Translate/blob/main/images/tool.png) |

Enterprise case cards use owner-approved career summaries, technical descriptions and scale figures. Internal research documents, application screenshots and implementation diagrams are not included.

## December 2026 personal albums

The photographs under `public/assets/life/` were supplied by the owner for the cat, community and travel albums. Website copies are orientation-corrected WebP images, resized proportionally to a maximum edge of 2000 pixels without cropping or stretching. Embedded metadata is removed; source originals remain outside the public website. The earlier `liz-cat-avatar.jpg` close-up is also retained in the cat album. Album captions and alternative text are maintained in both languages in `src/life.js`.

`public/assets/life/cats/cat-at-sunset.mp4` is an owner-supplied AI-generated cat clip. Its original H.264 video and AAC audio are retained without re-encoding or cuts, and its visible AI label is preserved. It is remuxed for progressive loading, with source account/device metadata removed and an AI-generation note retained. `cat-at-sunset-poster.webp` is a frame extracted from the same clip. Both language captions explicitly identify the clip as AI-generated.
