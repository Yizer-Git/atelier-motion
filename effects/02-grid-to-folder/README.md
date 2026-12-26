# Grid to Folder

Six procedural prints drift toward a hinged folder. A staggered flight ends in a damped spring. Move the pointer during the flight to change the drift.

From the project root:

```tsx
import Study from "./effects/02-grid-to-folder";

export function Example() {
  return (
    <div className="stage">
      <Study name="Grid to Folder" />
    </div>
  );
}
```

Open `/?effect=02&autoplay=1` for the three-second demo. Use `<Study preview />` inside a responsive tile. Canvas styles and geometry live in [index.tsx](index.tsx); see the [project notes](../../README.md) for shared dependencies.

Original implementation inspired by [Slate](https://slateteams.com/) via Awwwards.
