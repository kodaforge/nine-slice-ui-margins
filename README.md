# 9-Slice Game UI Starter: Measured Margins & Zero-Center Floor (Godot 4 / Unity / Cocos / CSS)

**To keep a 45-degree clipped sci-fi HUD corner sharp at any resolution, your 9-slice border margins must enclose the entire bevel and leave at least `1 px` of stretchable center (`target_width >= left_margin + right_margin + 1`).**

This starter repository ships a standalone `96 × 64 px` SVG practice frame (`16 px` symmetric slice borders), a Godot 4 `StyleBoxTexture` `.tres` resource, a runnable `verify-margins.mjs` floor calculator, and an interactive browser resizer.

## Measured Zero-Center Floor Reference

Calculated from real PNG dimensions in the [Sci-Fi HUD Frames 9-slice specification](https://freeui.net/pack/sci-fi-hud-01/):

| Asset Role | Source PNG | Slice Margins (T / R / B / L) | Fixed Sum (W × H) | Min 1px-Center Size |
| --- | --- | --- | --- | --- |
| Large HUD panel | `390 × 260 px` | `23 / 26 / 31 / 26` | `52 × 54 px` | **`53 × 55 px`** |
| Medium HUD panel | `303 × 197 px` | `20 / 16 / 20 / 16` | `32 × 40 px` | **`33 × 41 px`** |
| Wide button (lit) | `306 × 123 px` | `23 / 18 / 23 / 18` | `36 × 46 px` | **`37 × 47 px`** |
| Wide button (dim) | `309 × 123 px` | `17 / 21 / 23 / 21` | `42 × 40 px` | **`43 × 41 px`** |

- **At `53 px` wide** on the large HUD panel (`26 + 1 + 26`): both corner bevels remain 1:1 with a `1 px` center strip.
- **At `52 px` wide** (`26 + 0 + 26`): fixed borders meet with `0 px` stretchable center.
- **At `51 px` wide**: fixed margins (`52 px`) exceed control width by `1 px` (engines clamp, downscale borders, or overlap).

## Engine Setup Guides

1. **Godot 4**: Use `Theme` → `StyleBoxTexture` (not `NinePatchRect`) for interactive buttons with hover/pressed states — see the [Godot 4 nine-slice UI import guide](https://freeui.net/engine/godot/).
2. **Unity uGUI**: Switch texture importer `Mesh Type` from `Tight` to `Full Rect` so Sprite Editor slice handles apply — see [Unity uGUI Full Rect 9-slice setup](https://freeui.net/engine/unity/).
3. **Interactive SVG Practice & Mockup Splitting**: Test live in the [interactive 96x64 nine-slice HUD practice SVG](https://freeui.net/guides/sliced-frame/) or explore the [CozyUI screenshot-to-layered-UI pipeline](https://freeui.net/custom-ui/).
