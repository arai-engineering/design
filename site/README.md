[arai.engineering](../README.md) / Demo

# Argentine folktales

Read the stories in English or Argentine Spanish. Drag the print control, tap either end or use the keyboard to compare monochrome with colour. Open the reader to change the type size. The [field study](../studies/folktales.md) explains how the interactions work and links to the story sources.

| The gift of yerba mate | The fox and the armadillo | The Zonda wind |
| --- | --- | --- |
| ![A jaguar under a full moon](art/mate.webp) | ![A fox and armadillo in the maize](art/cosecha.webp) | ![Guanacos in the mountains](art/zonda.webp) |
| Guaraní legend · Litoral | Animal fable · Jujuy | Mountain legend · Cuyo |

The guide also includes an editable [SVG-framed field](../guide/art-direction.md#fit-a-border-to-a-native-field). Try the narrow setting with a long name.

## Open locally

From the repository root, use a [Bun runtime with the Markdown API](https://bun.com/blog/release-notes/bun-v1.3.8) to build the static pages. There are no packages to install.

```sh
bun run site/build.ts
```

Open `dist/index.html` in a browser. The Spanish edition starts at `dist/es/index.html`. Pages, images, styles and scripts use relative paths. For a local server, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory dist`. Only the contents of `dist/` are needed to host the site.

## Make a change

Edit [the tales](tales.ts), [templates](build.ts), [styles](style.css) or [browser interactions](reader.js). The guide pages come from the repository Markdown. Rebuild after edits.

Run `bun test tools` to build and check local links, anchors, assets and the portable skill. Then check one tale in each language at a narrow width, use the print control without dragging, change reading size and press Escape. Repeat with reduced motion, images off and JavaScript disabled. Story text, sources and chapter links should remain available.

## GitHub Pages

The [Pages workflow](../.github/workflows/pages.yml) runs `bun test tools` to build and check the site on pull requests to `main`. Each push to `main` repeats those checks and publishes the tested contents of `dist/` to [design.arai.engineering](https://design.arai.engineering/). Pull requests never deploy.

To republish the current site, open [GitHub Pages in Actions](https://github.com/arai-engineering/design/actions/workflows/pages.yml) and choose **Run workflow** on `main`. The [Pages settings](https://github.com/arai-engineering/design/settings/pages) hold the custom domain and HTTPS configuration. Keep **GitHub Actions** as the publishing source.
