---
ns: GRAPHICS
---

## HAS_SCALEFORM_MOVIE_LOADED

```c
// 0x85F01B8D5B90570E 0xDDFB6448
BOOL HAS_SCALEFORM_MOVIE_LOADED(int scaleformHandle);
```
Returns whether a scaleform movie has finished loading. The handle is returned by [REQUEST_SCALEFORM_MOVIE](#_0x11FE353CF9733E6F).

## Parameters

* **scaleformHandle**: The scaleform movie handle to check.

## Return value

Returns `true` if the scaleform movie is loaded, otherwise `false`.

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
