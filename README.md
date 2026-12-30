# Atelier Motion

Six short studies in interaction design. [Watch the 15-second reel](renders/atelier-motion-reel-15s.mp4) or explore the live gallery at `/`.

![Overview of the six studies](renders/overview.png)

| Study | Recording | Still |
| --- | --- | --- |
| [01 · Parallax Zoom Reveal](effects/01-parallax-zoom-reveal/) | [MP4](renders/01.mp4) | [PNG](renders/posters/01.png) |
| [02 · Grid to Folder](effects/02-grid-to-folder/) | [MP4](renders/02.mp4) | [PNG](renders/posters/02.png) |
| [03 · Paper Curl Gallery](effects/03-paper-curl-gallery/) | [MP4](renders/03.mp4) | [PNG](renders/posters/03.png) |
| [04 · Letter Roll Magnetic](effects/04-letter-roll-magnetic/) | [MP4](renders/04.mp4) | [PNG](renders/posters/04.png) |
| [05 · Border Beam Orbs](effects/05-border-beam-orbs/) | [MP4](renders/05.mp4) | [PNG](renders/posters/05.png) |
| [06 · Fluid Tactile Switches](effects/06-fluid-tactile-switches/) | [MP4](renders/06.mp4) | [PNG](renders/posters/06.png) |
| [08 · Optical Liquid Prism Slider](effects/08-liquid-prism-slider/) | Standalone HTML | — |
| [09 · Liquid Glass Atelier](effects/09-liquid-glass-atelier/) | Standalone HTML | — |

## Run locally

Use Node 22.13+ and pnpm. The project uses Vite, React, TypeScript, Tailwind CSS and Canvas 2D.

```sh
pnpm install
pnpm dev
```

Open the local URL printed by Vite. Pause all previews for a still index, or select a study to play it full screen. Direct links use `/?effect=01&autoplay=1` through `06`. The 16:9 canvas fits the available viewport. Reload to replay any study. After autoplay, try moving across the paper sheets or clicking the switches.

## Render and verify

Use ffmpeg with libx264 and ffprobe on PATH. Install the matching Chromium build once if it isn't cached.

```sh
pnpm exec playwright install chromium
pnpm build
pnpm render
```

The render command builds and serves a local production preview. It replaces the seven videos, stills, review frames and [probe report](renders/REPORT.txt). Each standalone study lasts three seconds. The reel samples the same paths at 1.2× speed with editorial labels and direct cuts. All outputs are silent 1920×1080 H.264 at 60 fps, CRF 18, yuv420p, fast start.

After the fonts load, `window.__seek(seconds)` stops the live clock and draws a specific frame; `window.__duration` is in seconds. The renderer pipes high-quality JPEG frames to ffmpeg. The verifier counts decoded frames, checks stream properties and extracts samples in `renders/check/`. For repeatable pixels, use the same browser build and OS.

## Reuse

Each folder exports a React component. Keep [studio.tsx](effects/studio.tsx) for the clock and drawing helpers, the font imports from [main.tsx](main.tsx), and the canvas sizing rules from [style.css](style.css). The two print studies also use [prints.ts](effects/prints.ts) and the coastal scene from study 01. For multiple instances use the preview prop; a standalone study owns the global seek function.

The studies are original implementations inspired by the sites credited in each folder. All scenes, prints and interface elements are drawn in code. DM Sans and Bodoni Moda are bundled locally through Fontsource under the SIL Open Font License.

[MIT license](LICENSE) for the project source and original artwork.
