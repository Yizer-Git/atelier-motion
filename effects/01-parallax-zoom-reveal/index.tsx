import {
  type C,
  component,
  box,
  grad,
  ease,
  label,
  rng,
  surface,
  sans,
  serif,
} from "../studio";
let texture: HTMLCanvasElement, mask: HTMLCanvasElement, anchor: number;
function prepare() {
  const g = surface(1920, 1080),
    r = rng(31);
  const data = g.createImageData(1920, 1080);
  for (let i = 0; i < data.data.length; i += 4) {
    data.data[i] = data.data[i + 1] = data.data[i + 2] = r() * 255;
    data.data[i + 3] = 21;
  }
  g.putImageData(data, 0, 0);
  texture = g.canvas;
  let m = surface(1920, 1080);
  box(m, 0, 0, 1920, 1080, 0, "#f7f4ec");
  m.globalCompositeOperation = "destination-out";
  label(m, "SOL", 930, 795, 740, "black", 1000, "center", sans, -43);
  let row = m.getImageData(960, 540, 650, 1).data;
  let start = 0;
  while (row[start * 4 + 3] > 0) start++;
  let end = start;
  while (row[end * 4 + 3] === 0) end++;
  anchor = 960 + (start + end) / 2;
  mask = m.canvas;
}
function poly(c: C, color: string, ...xy: number[]) {
  c.beginPath();
  for (let i = 0; i < xy.length; i += 2) c.lineTo(xy[i], xy[i + 1]);
  c.fillStyle = color;
  c.fill();
}
export function coast(c: C, p: number) {
  const rand = rng(79);
  box(
    c,
    0,
    0,
    1920,
    1080,
    0,
    grad(c, 0, 0, 0, 720, "#508ca1", "#b3ced0", "#ffefd0"),
  );
  box(c, 0, 684, 1920, 396, 0, grad(c, 0, 684, 0, 935, "#427887", "#11606b"));
  for (let i = 0; i < 3200; i++)
    box(
      c,
      rand() * 1920,
      684 + rand() * 300,
      rand() * 48,
      rand() * 2,
      0,
      "#fffddd32",
    );
  c.save();
  c.translate(150 * (1 - p), 0);
  poly(
    c,
    "#608087",
    500,
    684,
    900,
    633,
    1020,
    658,
    1190,
    615,
    1310,
    665,
    1500,
    684,
  );
  poly(c, "#3b666e", 1100, 684, 1400, 635, 1550, 562, 1800, 664, 1920, 684);
  c.restore();
  c.save();
  c.translate(-400 * (1 - p), 0);
  // Recessed terracotta arcade
  for (let i = 3; i >= 0; i--) {
    let x = 500 + i * 76,
      y = 431 + i * 22,
      r = 318 - i * 25;
    c.beginPath();
    c.rect(-600, -200, 1420 + i * 51, 1280);
    c.moveTo(x - r, 1100);
    c.arc(x, y, r, Math.PI, 2 * Math.PI);
    c.lineTo(x + r, 1100);
    c.closePath();
    c.fillStyle = i
      ? grad(c, 0, 100, 500, 800, "#441d1a", "#802f21", "#c66544")
      : grad(c, 0, 0, 640, 960, "#f9b581", "#dd764e", "#a4402b");
    c.fill("evenodd");
  }
  c.fillStyle = grad(c, 805, 0, 920, 0, "#743124", "#51231e");
  c.fillRect(818, 0, 158, 930);
  poly(c, "#63261e66", -400, 145, 182, 502, 182, 890, -400, 890);
  c.restore();
  box(c, 0, 890, 1920, 190, 0, grad(c, 0, 890, 0, 1080, "#ffe0ac", "#daa077"));
  poly(c, "#944731", 0, 890, 976 - 400 * (1 - p), 890, 552, 1080, 0, 1080);
  c.save();
  c.translate(530 * (1 - p), 80 * (1 - p));
  for (let i = 0; i < 14; i++) {
    let x = 1110 + 67 * i,
      y = 940 - 50 * i;
    box(c, x, y, 900, 1600 - y, 0, "#ac4d32");
    poly(c, "#ffbf8f", x, y, x + 67, y, x + 130, y - 14, x + 63, y - 14);
  }
  poly(c, "#ee9567", 1370, 1080, 1920, 425, 1920, 1080);
  c.restore();
  if (!texture) prepare();
  c.drawImage(texture, 0, 0);
}
export default component((c, t) => {
  const p = ease(t, 0, 2.84);
  coast(c, p);
  let z = ease(t, 0.18, 2.23),
    s = Math.exp(3.5 * z * z + 0.25 * z);
  if (s < 36) {
    c.save();
    c.translate(960 + (anchor - 960) * (1 - z), 540);
    c.scale(s, s);
    c.drawImage(mask, -anchor, -540);
    c.restore();
  }
  c.save();
  c.globalAlpha = 1 - ease(t, 0.4, 1.1);
  label(c, "A R C H I V E   /   0 1", 960, 174, 23, "#352d24");
  label(
    c,
    "Studies in sunlight",
    960,
    931,
    42,
    "#352d24",
    400,
    "center",
    serif,
  );
  c.restore();
  c.globalAlpha = ease(t, 2.08, 2.78);
  label(
    c,
    "Casa Sol",
    1210,
    290 - 30 * p,
    106,
    "#fffbee",
    400,
    "left",
    serif,
    -4,
  );
  label(
    c,
    "M A L L O R C A     /     3 9 °  N",
    1220,
    321,
    22,
    "#fffbee",
    600,
    "left",
  );
});
