import { useEffect, useRef } from "react";
export type C = CanvasRenderingContext2D;
export type Point = [number, number];
export const duration = 3;
export const clamp = (x: number) => Math.min(1, Math.max(0, x));
export function ease(t: number, a = 0, b = 1) {
  let u = clamp((t - a) / (b - a));
  return u * u * (3 - 2 * u);
}
export function spring(t: number) {
  return t < 0
    ? 0
    : 1 - Math.exp(-9 * t) * (Math.cos(14 * t) + 0.64 * Math.sin(14 * t));
}
export function path(t: number, ...keys: [number, number, number][]): Point {
  let [a, x, y] = keys[0];
  for (let [b, u, v] of keys.slice(1)) {
    if (t <= b) {
      let p = ease(t, a, b);
      return [x + (u - x) * p, y + (v - y) * p];
    }
    a = b;
    x = u;
    y = v;
  }
  return [x, y];
}
export const sans = '"DM Sans Variable"',
  serif = '"Bodoni Moda"';
export function label(
  c: C,
  s: string,
  x: number,
  y: number,
  size: number,
  color: string,
  weight = 500,
  align: CanvasTextAlign = "center",
  family = sans,
  tracking = 0,
) {
  c.font = weight + " " + size + "px " + family;
  c.textAlign = align;
  c.fillStyle = color;
  c.letterSpacing = tracking + "px";
  c.fillText(s, x, y);
  c.letterSpacing = "0px";
}
export type Paint = string | CanvasGradient | CanvasPattern;
export function box(
  c: C,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  color: Paint,
) {
  c.fillStyle = color;
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fill();
}
export function grad(
  c: C,
  x: number,
  y: number,
  u: number,
  v: number,
  ...colors: string[]
) {
  let g = c.createLinearGradient(x, y, u, v);
  colors.forEach((s, i) => g.addColorStop(i / (colors.length - 1), s));
  return g;
}
export function glow(c: C, x: number, y: number, r: number, color: string) {
  let g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, color.slice(0, 7) + "00");
  box(c, x - r, y - r, 2 * r, 2 * r, 0, g);
}
export function shadow(c: C, blur = 45, y = 22, color = "#21160930") {
  c.shadowBlur = blur * c.getTransform().a;
  c.shadowColor = color;
  c.shadowOffsetY = y * c.getTransform().a;
}
export function cursor(c: C, [x, y]: Point, press = 0) {
  c.save();
  c.translate(x, y);
  c.scale(1 - 0.2 * press, 1 - 0.2 * press);
  shadow(c, 9, 4, "#0005");
  let p = new Path2D("M0 0L12 48L22 33L40 30Z");
  c.lineJoin = "round";
  c.lineWidth = 7;
  c.strokeStyle = "white";
  c.stroke(p);
  c.fillStyle = "#171719";
  c.fill(p);
  c.restore();
}
export function surface(w: number, h: number) {
  let el = document.createElement("canvas");
  el.width = w;
  el.height = h;
  return el.getContext("2d")!;
}
export function rng(seed: number) {
  return () =>
    (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
}
export const fonts = Promise.all([
  document.fonts.load("500 36px " + sans),
  document.fonts.load("900 140px " + sans),
  document.fonts.load("400 160px " + serif),
]);
declare global {
  interface Window {
    __seek: (t: number) => void;
    __duration: number;
  }
}
export type Input = {
  point?: Point;
  left?: number;
  right?: number;
  clicks: { at: number; p: Point }[];
};
export type Draw = (c: C, t: number, input: Input) => void;
export type Props = {
  preview?: boolean;
  poster?: number;
  paused?: boolean;
  name?: string;
};
export function component(draw: Draw, interactive = false) {
  return function Study({ preview, poster = 1, paused, name }: Props) {
    const ref = useRef<HTMLCanvasElement>(null);
    useEffect(() => {
      let el = ref.current!,
        c = el.getContext("2d", { alpha: false })!,
        raf = 0,
        dead = false,
        frozen = false,
        start = performance.now(),
        last = -100,
        visible = true;
      let input: Input = { clicks: [] };
      function paint(t: number) {
        c.save();
        c.scale(el.width / 1920, el.height / 1080);
        draw(c, t, input);
        c.restore();
      }
      function tick(now: number) {
        if (dead || frozen) return;
        let t = Math.max(0, (now - start) / 1000);
        if (visible && now - last >= (preview ? 32 : 0)) {
          paint(preview ? (paused ? poster : t % 4 < 3 ? t % 4 : 3) : t);
          last = now;
        }
        if (!paused) raf = requestAnimationFrame(tick);
      }
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (paused && visible && !dead) fonts.then(() => paint(poster));
      });
      if (preview) observer.observe(el);
      if (!preview) {
        window.__duration = duration;
        window.__seek = (t) => {
          frozen = true;
          input = { clicks: [] };
          paint(t);
        };
        const point = (e: PointerEvent): Point => {
          let r = el.getBoundingClientRect();
          return [
            ((e.clientX - r.left) * 1920) / r.width,
            ((e.clientY - r.top) * 1080) / r.height,
          ];
        };
        el.onpointermove = (e) => {
          if (
            !frozen &&
            (!new URLSearchParams(location.search).has("autoplay") ||
              performance.now() - start > 3000)
          )
            input.point = point(e);
        };
        el.onpointerleave = () => {
          input.point = undefined;
        };
        el.onpointerdown = (e) => {
          let p = point(e);
          let t = (performance.now() - start) / 1000;
          if (interactive) {
            input.point = p;
            input.clicks.push({ at: t, p });
          } else start = performance.now();
        };
      }
      fonts.then(() => {
        start = performance.now();
        tick(start);
      });
      return () => {
        dead = true;
        observer.disconnect();
        cancelAnimationFrame(raf);
      };
    }, [preview, paused, poster]);
    return (
      <canvas
        aria-label={name}
        width={preview ? 768 : 1920}
        height={preview ? 432 : 1080}
        ref={ref}
      />
    );
  };
}
