import {
  type C,
  type Point,
  component,
  box,
  glow,
  grad,
  label,
  path,
  cursor,
  spring,
  shadow,
} from "../studio";
const demos = [
  { at: 0.51, p: [1280, 424] as Point },
  { at: 1.33, p: [1286, 575] as Point },
  { at: 2.2, p: [1226, 788] as Point },
];
export default component((c, t, { point, clicks }) => {
  box(
    c,
    0,
    0,
    1920,
    1080,
    0,
    grad(c, 0, 0, 1100, 1130, "#bacdda", "#688db8", "#193455"),
  );
  glow(c, 231, 105, 1213, "#fff8dbcc");
  for (let i = 0; i < 4; i++) {
    c.save();
    c.translate(960, 980 + i * 64);
    c.rotate(-0.44 + i * 0.12 + 0.048 * Math.sin(t * 2 + i));
    c.beginPath();
    c.ellipse(0, 0, 1650, 553 - i * 48, 0, 0, 7);
    c.fillStyle = grad(
      c,
      0,
      -553 + i * 48,
      0,
      100,
      "#eaf7ff",
      "#83afda",
      "#355e95",
      "#172c52",
    );
    c.fill();
    c.restore();
  }
  let m =
    point ??
    path(
      t,
      [0, 939, 296],
      [0.48, 1276, 419],
      [0.72, 1284, 423],
      [1.29, 1280, 573],
      [1.52, 1290, 578],
      [1.88, 1020, 758],
      [2.17, 1227, 786],
      [2.4, 1232, 796],
      [3, 1461, 853],
    );
  let events = clicks.length
    ? [...demos.filter((e) => e.at < clicks[0].at), ...clicks]
    : demos;
  function glass(c: C, y: number, h: number) {
    c.save();
    let dx = (m[0] - 960) / 600,
      dy = (m[1] - y) / 600;
    c.translate(960, y);
    c.transform(
      1 - 0.024 * dx * dx,
      0.036 * dx,
      -0.04 * dy,
      1 - 0.038 * dy * dy,
      0,
      0,
    );
    shadow(c, 80, 42, "#0b244963");
    box(
      c,
      -467,
      -h / 2,
      934,
      h,
      73,
      grad(c, -407, -h / 2, 407, h / 2, "#ffffffcc", "#deeafaad", "#f6fbff8a"),
    );
    c.shadowColor = "transparent";
    c.strokeStyle = grad(
      c,
      -310,
      -200,
      264,
      200,
      "#ffffff",
      "#ffffff48",
      "#ffffffc7",
    );
    c.lineWidth = 3;
    c.stroke();
    c.clip();
    glow(c, dx * 510, dy * 340, 394, "#ffffffaa");
    c.fillStyle = grad(
      c,
      dx * 510 - 500,
      0,
      dx * 510 + 150,
      -310,
      "#ffffff00",
      "#ffffff5a",
      "#ffffff00",
    );
    c.fillRect(-470, -300, 940, 600);
  }
  const ink = "#172b43";
  glass(c, 429, 485);
  label(c, "Soundscape", -389, -123, 64, ink, 650, "left", undefined, -3);
  box(c, -385, 68, 770, 2, 1, "#ffffff85");
  ["Spatial audio", "Noise reduction"].forEach((name, i) => {
    const y = i * 150 - 6;
    label(c, name, -385, y + 15, 44, ink, 500, "left", undefined, -1.4);
    let value = 0;
    events
      .filter(
        (e) => Math.abs(e.p[1] - 429 - y) < 68 && Math.abs(e.p[0] - 1265) < 115,
      )
      .forEach((e, j) => (value += (j % 2 ? -1 : 1) * spring(t - e.at)));
    c.save();
    c.translate(304, y);
    box(c, -82, -47, 164, 94, 47, grad(c, 0, -47, 0, 47, "#7c8fa6", "#adc0d1"));
    c.globalAlpha = Math.min(1, Math.max(0, value));
    box(c, -82, -47, 164, 94, 47, grad(c, 0, -47, 0, 47, "#135dde", "#459aff"));
    c.globalAlpha = 1;
    shadow(c, 11, 6, "#17315766");
    let w = 78 + 22 * Math.sin(value * Math.PI);
    box(
      c,
      -35 + 70 * value - w / 2,
      -39,
      w,
      78,
      39,
      grad(c, 0, -40, 0, 40, "#fff", "#eef4fa"),
    );
    c.restore();
  });
  c.restore();
  glass(c, 794, 175);
  box(c, -412, -57, 824, 114, 60, "#23456721");
  let index = 0,
    prev = 0;
  events
    .filter((e) => Math.abs(e.p[1] - 794) < 77 && Math.abs(e.p[0] - 960) < 418)
    .forEach((e) => {
      let next = Math.max(0, Math.min(2, Math.round((e.p[0] - 960) / 270) + 1));
      index +=
        (next - prev) *
        (0.8 * spring(t - e.at) +
          0.2 * Math.min(1, Math.max(0, (t - e.at) * 3)));
      prev = next;
    });
  c.save();
  shadow(c, 18, 8, "#22456b47");
  box(
    c,
    -404 + 270 * Math.min(2.02, Math.max(-0.02, index)),
    -50,
    268,
    100,
    50,
    "#fffffff2",
  );
  c.restore();
  ["Focus", "Ambient", "Studio"].forEach((s, i) =>
    label(c, s, (i - 1) * 270, 13, 37, ink, 600),
  );
  c.restore();
  if (!point)
    cursor(
      c,
      m,
      Math.max(0, ...events.map((e) => 1 - Math.abs(t - e.at - 0.06) * 9)),
    );
}, true);
