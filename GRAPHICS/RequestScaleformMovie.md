---
ns: GRAPHICS
---

## REQUEST_SCALEFORM_MOVIE

```c
// 0x11FE353CF9733E6F 0xC67E3DCB
int REQUEST_SCALEFORM_MOVIE(char* scaleformName);
```
Requests a scaleform movie to be loaded and returns a handle to it. Wait for [HAS_SCALEFORM_MOVIE_LOADED](#_0x85F01B8D5B90570E) to return true before drawing the movie, and call [SET_SCALEFORM_MOVIE_AS_NO_LONGER_NEEDED](#_0x1D132D614DD86811) to release it when done.

## Parameters

* **scaleformName**: The name of the scaleform movie to load, for example `instructional_buttons`.

## Return value

A handle to the requested scaleform movie, or `0` if it failed to load.

## Examples

```lua
local scaleform = RequestScaleformMovie("instructional_buttons")
while not HasScaleformMovieLoaded(scaleform) do
    Wait(0)
end
```

```js
const scaleform = RequestScaleformMovie("instructional_buttons");
while (!HasScaleformMovieLoaded(scaleform)) {
    await Delay(0);
}
```

```cs
int scaleform = RequestScaleformMovie("instructional_buttons");
while (!HasScaleformMovieLoaded(scaleform))
{
    await Delay(0);
}
```
