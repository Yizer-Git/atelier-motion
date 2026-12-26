import { component, box, grad, label, spring, ease, shadow } from "../studio";
import { print } from "../prints";
const places = [
  [363, 300, -0.18],
  [912, 230, 0.06],
  [1528, 339, 0.21],
  [480, 783, 0.14],
  [1040, 857, -0.09],
  [1478, 797, -0.17],
];
export default component((c, t, { point }) => {
  box(c, 0, 0, 1920, 1080, 0, "white");
  let open =
    ease(t, 0.13, 0.91) - ease(t, 1.73, 2.46) + 0.39 * spring(t - 2.51);
  let zoom = 0.73 + 0.27 * ease(t, 0.78, 2.36);
  c.translate(960, 610 + 68 * ease(t, 0, 1.88));
  c.scale(zoom, zoom);
  c.save();
  shadow(c, 68, 38, "#144f8d42");
  const back = new Path2D(
    "M-318 160 V-204 Q-318 -244 -278 -244 H-118 C-68 -244 -76 -198 -24 -198 H278 Q318 -198 318 -158 V160 Q318 204 274 204 H-274 Q-318 204 -318 160",
  );
  c.fillStyle = grad(c, 0, -245, 0, 200, "#65c5ff", "#2486d4", "#0962b4");
  c.fill(back);
  c.restore();
  box(c, -298, -176, 596, 353, 26, "#eef7ff");
  places.forEach(([x, y, a], i) => {
    let u = t - 0.29 - i * 0.147,
      k = ease(u, 0, 0.92),
      land = spring(u - 0.81);
    c.save();
    let dx =
      (point ? point[0] / 1920 - 0.5 : Math.sin(t * 3 + i)) * (18 + i * 4);
    c.translate(
      ((x - 960 + dx) * (1 - k)) / zoom + (i - 2.5) * 58 * k,
      ((y - 610 - 68 * ease(t, 0, 1.88) + 23 * Math.cos(t * 2 + i)) * (1 - k)) /
        zoom -
        (128 + 55 * open) * k -
        100 * Math.sin(k * Math.PI) +
        54 * land,
    );
    c.rotate(
      a * (1 - k) + (i - 2.5) * 0.064 * k + 0.16 * Math.sin(k * Math.PI),
    );
    c.scale(
      (1.25 - 0.24 * k) * (1 - 0.27 * Math.sin(k * Math.PI)),
      1.25 - 0.3 * k,
    );
    shadow(c, 29, 12, "#0f25352e");
    box(c, -119, -147, 238, 294, 13, "white");
    c.shadowColor = "transparent";
    box(c, -113, -141, 226, 282, 9, "white");
    c.clip();
    c.drawImage(print(i), -113, -141, 226, 282);
    c.restore();
  });
  c.save();
  c.translate(0, 204);
  c.scale(1 + 0.065 * open, 1 - 0.23 * open);
  shadow(c, 20, -4, "#00588847");
  box(
    c,
    -323,
    -358,
    646,
    358,
    38,
    grad(c, 0, -358, 0, 0, "#bbefff", "#77ceff", "#58b8fc"),
  );
  c.shadowColor = "transparent";
  c.lineWidth = 3;
  c.strokeStyle = "#ffffffaa";
  c.stroke();
  label(c, "✳", 0, -125, 127, "#217bb77a");
  c.restore();
  c.globalAlpha = ease(t, 1.82, 2.52);
  label(c, "Selected works", 0, 287, 39, "#212329", 600);
  label(c, "6 items", 0, 333, 28, "#888e95");
});
