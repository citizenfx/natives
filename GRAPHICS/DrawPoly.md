---
ns: GRAPHICS
---

## DRAW_POLY

```c
// 0xAC26716048436851 0xABD19253
void DRAW_POLY(float x1, float y1, float z1, float x2, float y2, float z2, float x3, float y3, float z3, int red, int green, int blue, int alpha);
```

Draws a solid triangle in the world between three points. The triangle is one-sided: which face is visible depends on the winding order of the vertices. Overlapping triangles are not depth-sorted and render in the order they are drawn.

## Parameters

* **x1**: The world X coordinate of the first vertex.
* **y1**: The world Y coordinate of the first vertex.
* **z1**: The world Z coordinate of the first vertex.
* **x2**: The world X coordinate of the second vertex.
* **y2**: The world Y coordinate of the second vertex.
* **z2**: The world Z coordinate of the second vertex.
* **x3**: The world X coordinate of the third vertex.
* **y3**: The world Y coordinate of the third vertex.
* **z3**: The world Z coordinate of the third vertex.
* **red**: The red component of the triangle color, from 0 to 255.
* **green**: The green component of the triangle color, from 0 to 255.
* **blue**: The blue component of the triangle color, from 0 to 255.
* **alpha**: The alpha (opacity) component of the triangle color, from 0 to 255.

## Examples

```lua
-- Draws a red triangle with 50% opacity for one frame.
DrawPoly(
    0.0, 0.0, 1.0,
    0.0, 1.0, 1.0,
    1.0, 0.0, 1.0,
    255, 0, 0, 128
)
```

```js
// Draws a red triangle with 50% opacity for one frame.
DrawPoly(
    0.0, 0.0, 1.0,
    0.0, 1.0, 1.0,
    1.0, 0.0, 1.0,
    255, 0, 0, 128
);
```

```cs
// Draws a red triangle with 50% opacity for one frame.
DrawPoly(
    0.0f, 0.0f, 1.0f,
    0.0f, 1.0f, 1.0f,
    1.0f, 0.0f, 1.0f,
    255, 0, 0, 128);
```
