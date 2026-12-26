# Letter Roll Magnetic

Clipped pairs of glyphs roll with a delay per letter. Move toward a button to pull it off center and click for spring feedback. These are demonstration controls.

From the project root:

```tsx
import Study from "./effects/04-letter-roll-magnetic";

export function Example() {
  return (
    <div className="stage">
      <Study name="Letter Roll Magnetic" />
    </div>
  );
}
```

Open `/?effect=04&autoplay=1` for the three-second demo. Use `<Study preview />` inside a responsive tile. Canvas styles and geometry live in [index.tsx](index.tsx); see the [project notes](../../README.md) for shared dependencies.

Original implementation inspired by Baseline Studio and [Magic UI](https://magicui.design/).
