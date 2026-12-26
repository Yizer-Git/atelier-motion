import { build, preview } from "vite";
import { chromium } from "playwright";
import { mkdirSync, copyFileSync } from "node:fs";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { verify } from "./verify.mjs";
const names = [
  "Parallax Zoom Reveal",
  "Grid to Folder",
  "Paper Curl Gallery",
  "Letter Roll Magnetic",
  "Border Beam Orbs",
  "Fluid Tactile Switches",
];
const reel = "atelier-motion-reel-15s";
for (const dir of ["renders/check", "renders/posters"])
  mkdirSync(dir, { recursive: true });
await build();
const server = await preview({ preview: { host: "127.0.0.1", port: 4173 } });
let browser;
function encoder(key) {
  const proc = spawn(
    "ffmpeg",
    [
      "-y",
      "-loglevel",
      "error",
      "-f",
      "image2pipe",
      "-framerate",
      "60",
      "-vcodec",
      "mjpeg",
      "-i",
      "pipe:0",
      "-vf",
      "scale=in_range=full:out_range=tv:out_color_matrix=bt709",
      "-colorspace",
      "bt709",
      "-c:v",
      "libx264",
      "-threads",
      "6",
      "-preset",
      "veryfast",
      "-crf",
      "18",
      "-pix_fmt",
      "yuv420p",
      "-movflags",
      "+faststart",
      "renders/" + key + ".mp4",
    ],
    { stdio: ["pipe", "ignore", "inherit"] },
  );
  const exit = once(proc, "close");
  return {
    async add(data) {
      if (!proc.stdin.write(Buffer.from(data, "base64")))
        await once(proc.stdin, "drain");
    },
    async finish() {
      proc.stdin.end();
      if ((await exit)[0]) throw Error("Encoding failed: " + key);
    },
  };
}
try {
  browser = await chromium.launch({
    args: ["--disable-accelerated-2d-canvas"],
  });
  const page = await browser.newPage({
    viewport: { width: 1920, height: 1080 },
  });
  page.on("pageerror", (err) => console.error(err));
  const movie = encoder(reel);
  for (let i = 0; i < 6; i++) {
    const id = "0" + (i + 1);
    await page.goto(
      server.resolvedUrls.local[0] + "?effect=" + id + "&autoplay=1",
    );
    await page.waitForFunction(() => typeof window.__seek === "function");
    const duration = await page.evaluate(() => window.__duration);
    const clip = encoder(id);
    for (const cut of [false, true]) {
      const frames = cut ? 150 : duration * 60;
      for (let f = 0; f < frames; f++) {
        const data = await page.evaluate(
          ({ t, pill }) => {
            window.__seek(t);
            const el = document.querySelector("canvas");
            if (pill) {
              const c = el.getContext("2d");
              c.save();
              if (pill.startsWith("03")) c.translate(62, 11);
              c.font = '550 25px "DM Sans Variable"';
              c.fillStyle = "rgba(20,20,22,.86)";
              c.beginPath();
              c.roundRect(48, 36, c.measureText(pill).width + 50, 56, 28);
              c.fill();
              c.fillStyle = "#fff";
              c.fillText(pill, 73, 73);
              c.restore();
            }
            return el.toDataURL("image/jpeg", 0.985).split(",")[1];
          },
          {
            t: (f * duration) / frames,
            pill: cut ? id + "  ·  " + names[i] : "",
          },
        );
        await (cut ? movie : clip).add(data);
      }
      if (!cut) await clip.finish();
      console.log(id, cut ? "reel segment" : "clip", "done");
    }
  }
  await movie.finish();
  mkdirSync("dist/renders", { recursive: true });
  copyFileSync("renders/" + reel + ".mp4", "dist/renders/" + reel + ".mp4");
  verify();
} finally {
  await browser?.close();
  server.httpServer.close();
}
