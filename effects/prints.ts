import { box, glow, grad, label, surface, serif, rng } from "./studio";
import { coast } from "./01-parallax-zoom-reveal";
const prints: HTMLCanvasElement[] = [];
export function print(id: number) {
  if (prints[id]) return prints[id];
  const c = surface(640, 800),
    rand = rng(id + 821);
  box(
    c,
    0,
    0,
    640,
    800,
    0,
    ["#fe5025", "#efe7d3", "#142018", "#bbd8ff", "#202022", "#e9e2d2", "#222"][
      id
    ],
  );
  c.save();
  switch (id) {
    case 0:
      for (let i = 0; i < 24; i++) {
        c.save();
        c.translate(320, 450);
        c.rotate(i * 0.131);
        c.beginPath();
        c.ellipse(0, 0, 273, 56, 0, 0, 7);
        c.fillStyle = "#241b19";
        c.fill();
        c.restore();
      }
      label(c, "Sonic", 33, 121, 120, "#211816", 800, "left", undefined, -8);
      label(c, "Nº 08", 598, 110, 36, "#211816", 500, "right");
      break;
    case 1:
      c.scale(0.8, 0.8);
      c.translate(-130, 0);
      coast(c, 1);
      break;
    case 2:
      for (let i = 0; i < 60; i++) {
        c.save();
        c.translate(rand() * 760, rand() * 960);
        c.rotate(rand() * 5);
        c.fillStyle = grad(
          c,
          -90,
          0,
          90,
          0,
          "#0d211a",
          "#879549",
          "#374b28",
          "#0a1915",
        );
        c.beginPath();
        c.ellipse(0, 0, 86, 360, 0, 0, 7);
        c.fill();
        c.restore();
      }
      label(c, "Flora", 320, 458, 207, "#fffcd7", 400, "center", serif, -12);
      break;
    case 3:
      glow(c, 90, 400, 540, "#ffffff");
      glow(c, 490, 380, 440, "#3635fe");
      glow(c, 380, 690, 390, "#ff9b57");
      label(c, "Air", 34, 223, 252, "white", 500, "left", undefined, -16);
      label(c, "VOLUME   02", 50, 750, 23, "white", 600, "left");
      break;
    case 4:
      for (let i = 0; i < 36; i++) {
        c.save();
        c.translate(320, 400);
        c.rotate(0.038 * i);
        box(
          c,
          -600,
          -460 + i * 25,
          1200,
          24,
          0,
          grad(c, -310, 0, 330, 0, "#111", "#eee", "#777", "#171717", "#fff"),
        );
        c.restore();
      }
      break;
    case 5:
      label(c, "Forme", 320, 175, 187, "#262320", 400, "center", serif, -10);
      box(c, 81, 245, 478, 478, 239, "#bf3320");
      box(c, 320, 245, 239, 478, 0, "#191919");
      break;
    case 6:
      box(
        c,
        0,
        0,
        640,
        800,
        0,
        grad(c, 0, 0, 0, 800, "#59697a", "#f3bb93", "#ecdabe"),
      );
      box(c, 375, 202, 109, 109, 60, "#fff6dd");
      for (let i = 0; i < 7; i++)
        for (let x = 0; x < 640; x++) {
          let y =
            405 +
            64 * i +
            62 * Math.sin(x * 0.008 + i * 3) +
            19 * Math.sin(x * 0.021 + i) +
            rand() * 6;
          box(
            c,
            x,
            y,
            1,
            800,
            0,
            [
              "#a78674",
              "#82645a",
              "#665158",
              "#403e44",
              "#283039",
              "#171f25",
              "#0d191e",
            ][i],
          );
        }
  }
  c.restore();
  let d = c.getImageData(0, 0, 640, 800);
  for (let i = 0; i < d.data.length; i += 4) {
    let v = 30 * (rand() - 0.5);
    for (let j = 0; j < 3; j++) d.data[i + j] += v;
  }
  c.putImageData(d, 0, 0);
  return (prints[id] = c.canvas);
}
