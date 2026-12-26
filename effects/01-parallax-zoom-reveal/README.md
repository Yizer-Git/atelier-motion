# Parallax Zoom Reveal

A camera moves through the right stroke of a cutout O. The opening is located from the rendered glyph, so the zoom follows the bundled font. An arcade, sea and stepped wall travel at different speeds.

From the project root:

```tsx
import Study from "./effects/01-parallax-zoom-reveal";

export function Example() {
  return (
    <div className="stage">
      <Study name="Parallax Zoom Reveal" />
    </div>
  );
}
```

Open `/?effect=01&autoplay=1` for the three-second demo. Use `<Study preview />` inside a responsive tile. Canvas styles and geometry live in [index.tsx](index.tsx); see the [project notes](../../README.md) for shared dependencies.

Original implementation inspired by Aceternity UI’s “GTA VI Poster” lab (typographic reveal technique only).
