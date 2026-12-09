---
ns: GRAPHICS
---

## DRAW_SCALEFORM_MOVIE

```c
// 0x54972ADAF0294A93 0x48DA6A58
void DRAW_SCALEFORM_MOVIE(int scaleformHandle, float x, float y, float width, float height, int red, int green, int blue, int alpha, int unk);
```

Draws a scaleform into a rectangle on screen. The scaleform must first be requested with [REQUEST_SCALEFORM_MOVIE](#_0x11FE353CF9733E6F) and loaded with [HAS_SCALEFORM_MOVIE_LOADED](#_0x85F01B8D5B90570E). Call this every frame to keep the scaleform visible.

## Parameters

* **scaleformHandle**: The handle returned by REQUEST_SCALEFORM_MOVIE.
* **x**: The X position of the center of the scaleform, from 0.0 (left) to 1.0 (right).
* **y**: The Y position of the center of the scaleform, from 0.0 (top) to 1.0 (bottom).
* **width**: The width of the scaleform, in normalized screen coordinates from 0.0 to 1.0.
* **height**: The height of the scaleform, in normalized screen coordinates from 0.0 to 1.0.
* **red**: The red component of the scaleform tint, from 0 to 255.
* **green**: The green component of the scaleform tint, from 0 to 255.
* **blue**: The blue component of the scaleform tint, from 0 to 255.
* **alpha**: The alpha (opacity) component of the scaleform tint, from 0 to 255.
* **unk**: Purpose unknown. Typically 0.

## Examples

```lua
local handle = RequestScaleformMovie("instructional_buttons")
while not HasScaleformMovieLoaded(handle) do
    Wait(0)
end

DrawScaleformMovie(handle, 0.5, 0.5, 0.25, 0.25, 255, 255, 255, 255, 0)
```

```js
const handle = RequestScaleformMovie("instructional_buttons");
while (!HasScaleformMovieLoaded(handle)) {
    await Delay(0);
}

DrawScaleformMovie(handle, 0.5, 0.5, 0.25, 0.25, 255, 255, 255, 255, 0);
```

```cs
int handle = RequestScaleformMovie("instructional_buttons");
while (!HasScaleformMovieLoaded(handle))
{
    await BaseScript.Delay(0);
}

DrawScaleformMovie(handle, 0.5f, 0.5f, 0.25f, 0.25f, 255, 255, 255, 255, 0);
```
