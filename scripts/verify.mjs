import { execFileSync as run } from "node:child_process";
import { writeFileSync } from "node:fs";
export function verify() {
  let report = ["File | Codec | Format | Size | FPS | Frames | Seconds"];
  for (let i = 0; i < 7; i++) {
    const id = i === 6 ? "atelier-motion-reel-15s" : "0" + (i + 1),
      file = "renders/" + id + ".mp4";
    const [s] = JSON.parse(
      run("ffprobe", [
        "-v",
        "error",
        "-count_frames",
        "-show_streams",
        "-of",
        "json",
        file,
      ]),
    ).streams;
    let line = [
      file,
      s.codec_name,
      s.pix_fmt,
      s.width + "x" + s.height,
      s.avg_frame_rate,
      s.nb_read_frames,
      s.duration,
    ].join(" | ");
    console.log(line);
    report.push(line);
    if (
      s.codec_name !== "h264" ||
      s.pix_fmt !== "yuv420p" ||
      s.width !== 1920 ||
      s.height !== 1080 ||
      s.avg_frame_rate !== "60/1" ||
      +s.duration !== (i === 6 ? 15 : 3) ||
      +s.nb_read_frames !== 60 * s.duration
    )
      throw Error(line);
    const extract = (time, dest, scale) =>
      run("ffmpeg", [
        "-loglevel",
        "error",
        "-y",
        "-ss",
        String(time),
        "-i",
        file,
        "-frames:v",
        "1",
        "-vf",
        "scale=" + scale + ":-1",
        dest,
      ]);
    if (i < 6)
      extract(
        [0.46, 0.62, 1.43, 1.15, 2.9, 2.65][i],
        "renders/posters/" + id + ".png",
        1920,
      );
    for (let t of i === 6 ? [0.5, 3, 6, 8.5, 12, 14.6] : [0.6, 1.5, 2.4])
      extract(t, "renders/check/" + id + "-" + t + ".png", 480);
  }
  writeFileSync("renders/REPORT.txt", report.join("\n") + "\n");
}
