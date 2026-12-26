# Border Beam Orbs

A conic highlight traces a rounded prompt card while an animated orb responds to a simulated submission. The response is a fixed local string.

From the project root:

```tsx
import Study from "./effects/05-border-beam-orbs";

export function Example() {
  return (
    <div className="stage">
      <Study name="Border Beam Orbs" />
    </div>
  );
}
```

Open `/?effect=05&autoplay=1` for the three-second demo. Use `<Study preview />` inside a responsive tile. Canvas styles and geometry live in [index.tsx](index.tsx); see the [project notes](../../README.md) for shared dependencies.

Original implementation inspired by [Libraries.dev](https://libraries.dev/) and [Magic UI](https://magicui.design/).
