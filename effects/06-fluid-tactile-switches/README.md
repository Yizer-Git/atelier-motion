# Fluid Tactile Switches

Two glass panels follow the pointer. Click either switch and select a listening mode. The switches animate independently with a damped step response.

From the project root:

```tsx
import Study from "./effects/06-fluid-tactile-switches";

export function Example() {
  return (
    <div className="stage">
      <Study name="Fluid Tactile Switches" />
    </div>
  );
}
```

Open `/?effect=06&autoplay=1` for the three-second demo. Use `<Study preview />` inside a responsive tile. Canvas styles and geometry live in [index.tsx](index.tsx); see the [project notes](../../README.md) for shared dependencies.

Original implementation inspired by [Uiverse](https://uiverse.io/) and [Inspira UI](https://inspira-ui.com/).
