# Forma — Poster Archive

**[Explore Forma](https://marselotska.github.io/forma-archive/)** · [Watch the walkthrough](https://marselotska.github.io/forma-archive/media/forma.mp4) · [Full-size screenshot](media/forma.png)

An interactive exhibition of fifteen prints. Scroll to cut between full-screen compositions, move the pointer over the background to see the next print, or select a print to inspect it. Gallery arranges the collection in a fan. Grid shows all fifteen together.

[![Forma exhibition with a tilted black-and-white sculpture poster against a yellow and blue backdrop](media/forma.png)](https://marselotska.github.io/forma-archive/)

Open index.html in a modern browser. Fonts, images, GSAP and Lenis are local. Use arrow keys, Home and End to navigate, and Escape to leave the viewer. A script-free index is available in all.html.

## Development

Use Node.js and Chrome. Run `npm ci`, `npx playwright install ffmpeg` and `npm test` to capture four viewport sizes and seven positions per size. The test writes screenshots and a local recording in validation.

## Credits

The site design and editorial labels are separate from the featured artwork. Individual works belong to their creators. [Source manifest](sources.json) lists the original Pinterest links. Reproduction rights have not been independently verified. No license to reuse third-party artwork is granted by this repository. Inter and Big Shoulders are distributed under their included font licenses. GSAP and Lenis retain their respective licenses.
