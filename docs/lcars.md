# LCARS rules this page follows

LCARS is the computer display style Michael Okuda designed for *Star Trek: The Next Generation*. This page records what the style was for, how it looked on screen, and the rules the CSS takes from it.

## What it was for

- **Show organization from across the room.** Okuda: "I wanted there to be a very, very strong, obvious sense of organization, even from a considerable distance. Even if that shape is in the background and out of focus, I want you to know these are grouped together, this flows into that, this intersects with that." ([This Week in Space 227, transcript](https://twit.tv/posts/transcripts/week-space-227-transcript))
- **Make dense information clear.** Gene Roddenberry asked for a user-friendly ship. Okuda took that to mean "extremely clear organization of very complicated information." ([Trek Today Q&A](https://trektoday.com/interviews/okuda_qa.shtml))
- **Look credible on camera.** The panels were "seldom seen closely." Okuda warns that software in the style needs "far more than simply mimicking the colors and patterns," because "one has to analyze the tasks and the users' needs in great detail." (same Q&A) The task here is a resume reader's: who is this, what does he do, and where has he done it.

## How it looked

- Printed plastic sheets lit from behind, chosen because banks of real buttons cost too much. The curved graphics "form frames along a grid, providing a structure into which buttons, labels, informational diagrams, and video are placed." ([*Make It So* excerpt, Gizmodo](https://gizmodo.com/design-lessons-from-star-trek-to-consider-before-creati-5945379))
- Flat color on black, with one very condensed sans serif in capitals. Okuda: "I mostly used Helvetica Ultra Compressed. I also used Letraset Compacta." ([quoted at thelcars.com](https://www.thelcars.com/fonts.php))
- The closest screen to a resume is the personnel database in *Voyager*, "Projections": a title at the top, a sidebar of coded blocks turning through elbows into bars, and the record in the open field. ([still](https://www.gtjlcars.de/LCARSindex/Lcarsbilder.htm))
- Six elbows measured from screen captures give a sidebar 4 to 8 times as wide as the bar is tall, an outer radius of 2 to 5 bar heights and an inner radius of 1 to 2. ([lcars-design-system, anatomy](https://github.com/JawsomeJason/lcars-design-system/blob/v0.7.0/spec/anatomy.md))

## The rules

| Topic | Rule | In the code |
| --- | --- | --- |
| Shape | Few shapes, repeated: elbow, block, bar and round end. | `shapes.css` |
| Gap | One gap separates the rows. Only the cells of a meter sit closer. | `--gap` |
| Elbow | One color turns the bar into the sidebar. The outer curve is large, the inner curve is small, and the leg is wider than the arm is tall. | `.elbow` |
| Ends | A run that stops ends in a round cap. An end that meets a shape stays square. | `header::after`, `.skill`, `.contact` |
| Color | Color groups. The frame carries no text, blocks carry labels in dark ink, and the accent marks section bars and titles. | `theme` in `resume.config.ts` |
| Type | Condensed capitals for labels and headings, sentence case for job titles and running text. The capitals of the name are as tall as its bar. | `h1`, `--display` |
| Labels | A label sits at the end of its block, inset. | `.block` |
| Codes | A section code counts the rows it heads, so `WE-09` has nine. | `sectionCode()` |
| Reading order | Title first, then down the sidebar to find a row, then across into the field. | `Entry.astro` |

## The elbow

The arm and the leg are two boxes of one color that overlap at the corner and share its outer curve. No gap can open between them, because they overlap. A small radial gradient fills the inner curve where they meet.

Two other drawings were tried. A thick `border` ties the inner radius to the outer one, so a wide leg gets an oval corner. One box with the ground color cut into it is less code, but its outer edge comes out slightly lighter than the original.

## Where the page departs from the screen

- The ground is the dark grey of the print resume, not black.
- The palette is one set of blues.
- Body text is 16 px in sentence case. On the show it was tiny capitals that nobody had to read.
