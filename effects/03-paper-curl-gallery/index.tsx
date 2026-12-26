import { component, box, label, path, cursor, shadow, grad } from "../studio";
import { print } from "../prints";
const sheets = [
  [3, 315, 465, 340, -0.18],
  [4, 1505, 346, 320, 0.17],
  [0, 1370, 774, 276, -0.14],
  [6, 734, 724, 327, 0.18],
  [5, 938, 401, 396, -0.06],
];
export default component((c, t, { point }) => {
  box(c, 0, 0, 1920, 1080, 0, "#FAF9F6");
  for (let x of [74, 1846])
    for (let y of [75, 1005]) {
      box(c, x - 12, y, 24, 1.6, 0, "#222");
      box(c, x, y - 12, 1.6, 24, 0, "#222");
    }
  label(
    c,
    "FIG. 03    /    PRINT ROOM",
    118,
    1012,
    20,
    "#353432",
    600,
    "left",
    undefined,
    2,
  );
  label(
    c,
    "ÉDITIONS    —    05",
    1802,
    83,
    20,
    "#353432",
    600,
    "right",
    undefined,
    2,
  );
  let mouse =
    point ??
    path(
      t,
      [0, 160, 720],
      [0.75, 499, 431],
      [1.58, 1080, 488],
      [2.33, 1460, 689],
      [3, 1205, 774],
    );
  sheets.forEach(([id, x, y, w, a], i) => {
    let phase = t * 2.2 + i * 1.73,
      dx = mouse[0] - x,
      dy = mouse[1] - y;
    let lift = Math.exp(-(dx * dx + dy * dy) / 150000);
    c.save();
    c.translate(
      x + 42 * Math.sin(phase) + dx * 0.043,
      y + 43 * Math.cos(phase) - lift * 58,
    );
    c.rotate(a + Math.sin(phase) * 0.1 + dx * 0.0001);
    c.scale(1 + 0.13 * lift, 1 + 0.13 * lift);
    let h = w * 1.25,
      bend = Math.sin(phase) * 0.38 + 0.72 * lift,
      art = print(id);
    c.save();
    shadow(c, 48 + 32 * lift, 30 + 34 * lift, "#3e302756");
    c.beginPath();
    for (const side of [-1, 1]) {
      for (let j = 0; j <= 60; j++) {
        const q = side * (1 - j / 30) * 0.98;
        c.lineTo(
          w * 0.5 * q * (1 - 0.12 * bend * bend * q * q),
          side * h * 0.49 * (1 + 0.11 * q * bend) + q * q * 90 * bend,
        );
      }
    }
    c.closePath();
    c.fillStyle = "#afaaa1";
    c.fill();
    c.restore();
    // Project vertical ribbons along a curved sheet, with a varying surface normal.
    let shade = grad(
      c,
      -w / 2,
      0,
      w / 2,
      0,
      "#1e110246",
      "#ffffff15",
      "#00000000",
      "#140f0921",
      "#ffffff56",
    );
    for (let j = 0; j < 200; j++) {
      const u = j / 200,
        q = u * 2 - 1,
        k = 1 + 0.11 * q * bend;
      let left = w * 0.5 * q * (1 - 0.12 * bend * bend * q * q),
        top = (-h * k) / 2 + q * q * 90 * bend;
      let width = (w / 200) * (1 - 0.36 * bend * bend * q * q) + 0.85;
      c.drawImage(art, u * 640, 0, 3.2, 800, left, top, width, h * k);
      c.fillStyle = shade;
      c.fillRect(left, top, width, h * k);
    }
    c.restore();
  });
  if (!point) cursor(c, mouse);
});
