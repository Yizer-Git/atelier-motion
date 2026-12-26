import "@fontsource-variable/dm-sans";
import "@fontsource/bodoni-moda/latin-400.css";
import "./style.css";
import { createRoot } from "react-dom/client";
import { useState } from "react";
import { fonts } from "./effects/studio";
import Study0 from "./effects/01-parallax-zoom-reveal";
import Study1 from "./effects/02-grid-to-folder";
import Study2 from "./effects/03-paper-curl-gallery";
import Study3 from "./effects/04-letter-roll-magnetic";
import Study4 from "./effects/05-border-beam-orbs";
import Study5 from "./effects/06-fluid-tactile-switches";
const studies = [Study0, Study1, Study2, Study3, Study4, Study5];
const names = [
  "Parallax Zoom Reveal",
  "Grid to Folder",
  "Paper Curl Gallery",
  "Letter Roll Magnetic",
  "Border Beam Orbs",
  "Fluid Tactile Switches",
];
function Gallery() {
  const [paused, set] = useState(false);
  return (
    <main className="mx-auto max-w-[1720px] px-[5%] pb-16">
      <header className="flex items-center justify-between border-b border-black/15 py-7">
        <div className="flex items-center gap-3 text-2xl font-bold tracking-[-.055em]">
          <i className="mark" />
          Atelier Motion
        </div>
        <a
          href="/renders/atelier-motion-reel-15s.mp4"
          className="rounded-full bg-black px-5 py-3 text-sm font-medium text-white hover:bg-neutral-700"
        >
          ▶　Play reel　<span className="opacity-65">0:15</span>
        </a>
      </header>
      <section className="flex items-end justify-between pt-12 pb-8">
        <h1 className="text-[clamp(32px,5vw,84px)] tracking-[-.065em] leading-none">
          Motion studies
          <sup className="ml-3 align-top text-base tracking-normal">(06)</sup>
        </h1>
        <button
          className="cursor-pointer text-sm pb-1"
          onClick={() => set(!paused)}
        >
          {paused ? "▶　Play all" : "Ⅱ　Pause all"}
        </button>
      </section>
      <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {studies.map((Study, i) => (
          <a
            className="group"
            key={i}
            href={"?effect=0" + (i + 1) + "&autoplay=1"}
          >
            <div className="overflow-hidden rounded-[14px] ring-1 ring-black/5">
              <Study
                preview
                paused={paused}
                poster={[0.47, 0.53, 1.36, 1.14, 1.9, 2.53][i]}
              />
            </div>
            <div className="mt-4 flex items-center gap-3 text-lg font-medium tracking-tight">
              <span className="font-mono text-xs text-neutral-500">
                0{i + 1}
              </span>
              {names[i]}
              <span className="ml-auto group-hover:translate-x-1 transition-transform">
                ↗
              </span>
            </div>
          </a>
        ))}
      </div>
    </main>
  );
}
const i = Number(new URLSearchParams(location.search).get("effect")) - 1,
  Study = studies[i];
fonts.then(() =>
  createRoot(document.getElementById("root")!).render(
    Study ? (
      <div className="stage">
        <Study name={names[i]} />
      </div>
    ) : (
      <Gallery />
    ),
  ),
);
