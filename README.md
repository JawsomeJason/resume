# LCARS resume

Jason Featheringham's resume, drawn as an LCARS display from *Star Trek: The Next Generation*. It is one static page of semantic HTML and plain CSS, built with Astro. It ships no JavaScript.

Read it at [jawsomejason.github.io/resume](https://jawsomejason.github.io/resume/).

![The resume on a desktop screen and on a phone](docs/screens.png)

## Run it

You need Node 22.23.4 or later and pnpm 11.

```sh
pnpm install
pnpm dev      # local server
pnpm test     # config and schema tests
pnpm build    # type check, then write dist/
```

The page also prints on one US Letter page.

## Change the resume

Edit `resume.config.ts`. It holds every word, link, date, skill level and color on the page, and the address the page is served from. No component contains content. Logos go in `src/logos/`, and the config names them.

`src/resume.ts` checks the config on every build. The build stops with the field name and the reason when:

- a field is missing or empty
- a link is not `https:` or `mailto:`
- the language is not a valid tag, such as `en-US`
- a role ends before it starts, or roles are not newest first
- a logo file does not exist

## How it is built

| Path | What it holds |
| --- | --- |
| `resume.config.ts` | The content and the theme |
| `src/resume.ts` | The schema, its types and three small helpers |
| `src/styles/tokens.css` | Lengths, in points of the printed page |
| `src/styles/shapes.css` | The shapes: elbow, block, skill meter, contact row |
| `src/styles/layout.css` | How the shapes sit on the grid at each size |
| `src/styles/print.css` | The paper version, which never loads the frame |
| `src/components/` | `Link`, `Points`, `Entry` and `Section`, then `Role`, `Logos` and `Skill` |

Three choices do most of the work:

- **One unit.** The page began as a printed resume 612 points wide, so every length is a number of those points. One point is 2 px on screen, and it grows with the reader's font size.
- **One grid.** `main` owns the columns: pill, sidebar, accent and field. Every section and row borrows them through `subgrid`, so each sidebar block is as tall as the job beside it.
- **One container.** The layout responds to the width of the page. The text keeps its size, and the name bar shrinks to fit beside the elbow. On a phone the sidebar becomes a rail, and each employer block becomes a bar that bends down into it.

[docs/lcars.md](docs/lcars.md) lists the LCARS rules behind the design and their sources.

## Credits

- LCARS was designed by Michael Okuda for *Star Trek: The Next Generation* and is the property of Paramount. This page is an unofficial fan work, not affiliated with or endorsed by Paramount. It uses no artwork from the show.
- [Antonio](https://github.com/googlefonts/antonioFont) and [Lato](https://www.latofonts.com/) are used under the SIL Open Font License 1.1. The licenses are in `src/fonts/`.
- The company logos are trademarks of their owners. They identify past employers.

## License

The code is under the [MIT License](LICENSE).

The license does not cover the resume text and personal details, in `resume.config.ts` and in the pictures of the page. They are © Jason Featheringham, all rights reserved. The fonts and logos keep their own terms, listed under Credits.
