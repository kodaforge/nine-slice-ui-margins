---
name: nine-slice-ui-margins
description: Calculate safe 9-slice (nine-patch) UI margins, zero-center collapse floors, and Godot 4 StyleBoxTexture / Unity Sprite Editor / CSS border-image settings for resizable game HUD panels.
---

# Nine-Slice UI Margins Skill

Use this skill whenever designing, auditing, or importing resizable game UI panels (HUD frames, dialog boxes, buttons) in Godot 4, Unity, Unreal Engine, or web CSS so corners never distort or overlap at narrow widths.

## Core Formula (Zero-Center Collapse Floor)

Given a source texture of size `W × H` with measured 9-slice margins `(top, right, bottom, left)`:
- **Horizontal collapse floor**: `min_width = left + right`
  - At `target_width < left + right`, the fixed side patches exceed the rendered width and overlap or clip.
  - At `target_width == left + right`, the stretchable center region collapses to `0 px`.
  - First safe stretchable width: `left + right + 1 px`.
- **Vertical collapse floor**: `min_height = top + bottom`

### Measured Example (`390 × 260` Sci-Fi HUD Panel)
- Margins `(top, right, bottom, left)` = `(23, 26, 31, 26)`
- Horizontal fixed total = `26 + 26 = 52 px` → `51 px` clips by 1 px, `52 px` leaves 0 px center, `53 px` leaves 1 px stretchable center.
- Vertical fixed total = `23 + 31 = 54 px`.

## Engine Mapping Quick Reference

| Engine / Target | Property Names | Cut Order |
| :--- | :--- | :--- |
| **Godot 4** (`StyleBoxTexture`) | `texture_margin_top`, `texture_margin_right`, `texture_margin_bottom`, `texture_margin_left` | Top, Right, Bottom, Left |
| **Unity** (`Sprite Editor -> Border`) | `L`, `B`, `R`, `T` (note Unity stores bottom-up Y) | Left, Bottom, Right, Top |
| **CSS** (`border-image`) | `border-image-slice: <top> <right> <bottom> <left> fill;` | Top, Right, Bottom, Left |

## Verification Checklist

1. Measure source sprite dimensions and corner ornament bounds in integer pixels.
2. Verify `target_width > left + right` and `target_height > top + bottom` for all responsive breakpoints (including narrow mobile layouts).
3. Test an interactive width sweep using the downloadable practice frame at https://freeui.net/guides/sliced-frame/ or the scripts in this repository.
