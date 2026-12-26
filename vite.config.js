import tailwind from "@tailwindcss/vite";
import { existsSync, mkdirSync, copyFileSync } from "node:fs";
const reel = "renders/atelier-motion-reel-15s.mp4";
export default {
  plugins: [
    tailwind(),
    {
      name: "local-reel",
      apply: "build",
      closeBundle() {
        if (existsSync(reel)) {
          mkdirSync("dist/renders", { recursive: true });
          copyFileSync(reel, "dist/" + reel);
        }
      },
    },
  ],
};
