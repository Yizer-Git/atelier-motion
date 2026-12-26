import {
  component,
  box,
  label,
  path,
  cursor,
  ease,
  spring,
  sans,
  type Point,
} from "../studio";
export default component((c, t, input) => {
  const { point, clicks } = input;
  const ink = "#151514",
    paper = "#fcfcfa";
  box(c, 0, 0, 1920, 1080, 0, paper);
  let m =
    point ??
    path(
      t,
      [0, 1480, 576],
      [0.97, 792, 813],
      [1.36, 809, 826],
      [2.03, 1174, 816],
      [2.5, 1189, 821],
      [3, 1376, 735],
    );
  const near = ([x, y]: Point, u: number) =>
    Math.hypot((x - u) / 2, y - 820) < 94;
  function roll(
    text: string,
    x: number,
    y: number,
    size: number,
    time: number,
    color: string,
    bold = 750,
  ) {
    const tracking = -size * (size > 90 ? 0.069 : 0.035);
    c.font = bold + " " + size + "px " + sans;
    const widths = [...text].map((l) => c.measureText(l).width + tracking);
    let pos = x - widths.reduce((a, b) => a + b) / 2 + tracking / 2;
    [...text].forEach((l, i) => {
      let k = ease(time - i * (size > 90 ? 0.056 : 0.026), 0, 0.48);
      c.save();
      c.beginPath();
      c.rect(
        pos - size * 0.1,
        y - size * 0.79,
        widths[i] + size * 0.23,
        size * (size > 90 ? 0.86 : 1.02),
      );
      c.clip();
      for (let j = 0; j < 2; j++) {
        let d = j - k;
        c.save();
        c.translate(pos, y + d * size * 1.04);
        c.scale(1, 1 - 0.36 * Math.abs(d));
        label(c, l, 0, 0, size, color, bold, "left");
        c.restore();
      }
      c.restore();
      pos += widths[i];
    });
  }
  roll("Move with", 960, 372, 271, t - 0.06, ink);
  let hit = clicks.at(-1)?.at ?? 1.19;
  roll("intent.", 1084, 649, 277, t < 1.24 ? t - 0.38 : t - 1.24, ink);
  c.save();
  c.translate(542, 552);
  c.rotate(ease(t, 0, 1.2) * 2 + spring(t - hit) * 0.77);
  for (let i = 0; i < 12; i++) {
    c.rotate(Math.PI / 6);
    box(c, -14, -98, 28, 98, 0, ink);
  }
  c.restore();
  ["View work", "Get in touch"].forEach((s, i) => {
    let x = 766 + i * 381,
      hover = near(m, x),
      k = 1 - ease(Math.hypot(m[0] - x, m[1] - 820), 0, 295);
    if (point) {
      const key = i ? "right" : "left";
      if (!hover) input[key] = Infinity;
      else if (input[key] === Infinity) input[key] = t;
    }
    let elapsed =
      t -
      (point
        ? (clicks.filter((e) => near(e.p, x)).at(-1)?.at ?? 99)
        : i
          ? 2.29
          : 1.19);
    let press = spring(elapsed) - spring(elapsed - 0.122);
    c.save();
    c.translate(x + (m[0] - x) * k * 0.38, 820 + (m[1] - 820) * k * 0.52);
    c.scale(1 - 0.094 * press, 1 - 0.094 * press);
    let dark = i ? hover : !hover;
    box(c, -175, -61, 350, 122, 64, dark ? ink : paper);
    c.lineWidth = 3;
    c.strokeStyle = ink;
    c.stroke();
    let fg = dark ? paper : ink;
    roll(
      s,
      -28,
      14,
      40,
      point ? t - ((i ? input.right : input.left) ?? 0) : t - (i ? 1.74 : 0.66),
      fg,
      600,
    );
    c.translate(110, -1);
    c.rotate(-k * 0.74);
    c.beginPath();
    c.moveTo(-17, 0);
    c.lineTo(17, 0);
    c.lineTo(3, -14);
    c.moveTo(17, 0);
    c.lineTo(3, 14);
    c.strokeStyle = fg;
    c.lineWidth = 3.5;
    c.stroke();
    c.restore();
  });
  if (!point)
    cursor(
      c,
      m,
      Math.max(0, 1 - Math.min(Math.abs(t - 1.25), Math.abs(t - 2.35)) * 9),
    );
}, true);
