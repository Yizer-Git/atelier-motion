# Paper Curl Gallery

Each print is divided into 200 vertical strips. A curved projection changes their height, spacing and shading with pointer distance. Move across a sheet to lift it.

From the project root:

```tsx
import Study from "./effects/03-paper-curl-gallery";

export function Example() {
  return (
    <div className="stage">
      <Study name="Paper Curl Gallery" />
    </div>
  );
}
```

Open `/?effect=03&autoplay=1` for the three-second demo. Use `<Study preview />` inside a responsive tile. Canvas styles and geometry live in [index.tsx](index.tsx); see the [project notes](../../README.md) for shared dependencies.

Original implementation inspired by [SLSH Design Studio](https://slsh.studio/) via Awwwards.
