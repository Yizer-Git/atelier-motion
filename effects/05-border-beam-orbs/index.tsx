import {
  component,
  box,
  glow,
  grad,
  ease,
  label,
  shadow,
  cursor,
  path,
  spring,
} from "../studio";
export default component((c, t) => {
  const reveal = ease(t, 0.96, 1.76),
    send = spring(t - 0.72);
  for (const night of [0, 1]) {
    if ((night === 1 && reveal === 0) || (night === 0 && reveal === 1))
      continue;
    c.save();
    if (night === 1 && reveal < 1) {
      c.beginPath();
      c.arc(1429, 791, 1660 * reveal, 0, Math.PI * 2);
      c.clip();
    }
    const tone = (a: number, b: number) =>
      "rgb(" +
      [0, 1, 2].map((i) => a + (b - a) * night + i * night * 3).join(",") +
      ")";
    const ink = tone(26, 244),
      muted = tone(108, 166);
    box(c, 0, 0, 1920, 1080, 0, tone(247, 12));
    glow(c, 960, 463, 740, "#8383ff28");
    c.save();
    c.translate(960, 329 - 37 * send);
    let scale = 1 + 0.29 * send + 0.06 * Math.sin(9 * t);
    c.scale(scale, scale);
    glow(c, 0, 0, 216, "#9273ffaa");
    c.rotate(t * 2);
    let sphere = c.createRadialGradient(-33, -40, 7, 0, 0, 108);
    ["#ffffff", "#98fcff", "#8092ff", "#6745ef", "#dba6ff"].forEach((s, i) =>
      sphere.addColorStop(i / 4, s),
    );
    box(c, -102, -102, 204, 204, 102, sphere);
    for (let i = 0; i < 53; i++) {
      c.rotate(0.124);
      c.beginPath();
      c.ellipse(
        0,
        0,
        103 + 13 * Math.sin(i * 0.24 + t * 6),
        57 + 39 * Math.cos(i * 0.21 + t * 4),
        0,
        0,
        Math.PI * 2,
      );
      c.strokeStyle = i % 2 ? "#ffffff70" : "#75edff87";
      c.lineWidth = 1.7;
      c.stroke();
    }
    c.restore();
    let response = "A quiet house at the edge of the sea.";
    let count = Math.floor(response.length * ease(t, 1.46, 2.86));
    label(
      c,
      t < 0.81
        ? "What shall we make?"
        : count
          ? response.slice(0, count)
          : "Thinking" + ".".repeat(Math.floor(t * 7) % 4),
      960,
      548,
      62,
      ink,
      500,
      "center",
      undefined,
      -2.6,
    );
    c.save();
    c.translate(960, 747);
    let beam = c.createConicGradient(t * 3.8, 0, 0);
    [
      "#9487f955",
      "#9487f933",
      "#776dfc",
      "#82faff",
      "#ffffff",
      "#e08cff",
      "#9487f955",
    ].forEach((s, i) =>
      beam.addColorStop([0, 0.49, 0.83, 0.91, 0.95, 0.966, 1][i], s),
    );
    shadow(c, 67, 26, "#33296c28");
    box(c, -562, -125, 1124, 250, 55, beam);
    c.shadowColor = "#8560ff89";
    c.shadowBlur = 19;
    c.shadowOffsetY = 0;
    box(c, -562, -125, 1124, 250, 55, beam);
    c.shadowColor = "transparent";
    box(c, -557, -120, 1114, 240, 51, tone(255, 24));
    label(
      c,
      "Write a title for a coastal retreat",
      -506,
      -26,
      40,
      ink,
      500,
      "left",
      undefined,
      -1,
    );
    label(c, "+", -486, 81, 54, muted, 400);
    label(c, "Compose", -425, 74, 29, muted, 500, "left");
    c.translate(469, 44);
    let s = 1 - 0.16 * (send - spring(t - 0.83));
    c.scale(s, s);
    box(
      c,
      -46,
      -46,
      92,
      92,
      46,
      grad(c, -46, -46, 46, 46, "#9c88ff", "#5749ea"),
    );
    c.beginPath();
    c.moveTo(0, 20);
    c.lineTo(0, -19);
    c.lineTo(-17, -2);
    c.moveTo(0, -19);
    c.lineTo(17, -2);
    c.lineWidth = 5;
    c.lineCap = "round";
    c.strokeStyle = "white";
    c.stroke();
    c.restore();
    c.restore();
  }
  c.globalAlpha = 1 - ease(t, 0.93, 1.23);
  cursor(
    c,
    path(
      t,
      [0, 1607, 903],
      [0.7, 1436, 801],
      [0.9, 1438, 806],
      [1.3, 1582, 895],
    ),
    send - spring(t - 0.83),
  );
});
