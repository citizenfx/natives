---
ns: GRAPHICS
---

## SET_SCALEFORM_MOVIE_AS_NO_LONGER_NEEDED

```c
// 0x1D132D614DD86811 0x5FED3BA1
void SET_SCALEFORM_MOVIE_AS_NO_LONGER_NEEDED(int* scaleformHandle);
```
Releases a scaleform movie, freeing its memory. The handle is passed by reference; see [REQUEST_SCALEFORM_MOVIE](#_0x11FE353CF9733E6F).

## Parameters

* **scaleformHandle**: A pointer to the scaleform movie handle to release.

## Examples

```lua
local scaleform = RequestScaleformMovie("instructional_buttons")
while not HasScaleformMovieLoaded(scaleform) do
    Wait(0)
end
SetScaleformMovieAsNoLongerNeeded(scaleform)
```

```js
const scaleform = RequestScaleformMovie("instructional_buttons");
while (!HasScaleformMovieLoaded(scaleform)) {
    await Delay(0);
}
SetScaleformMovieAsNoLongerNeeded(scaleform);
```

```cs
int scaleform = RequestScaleformMovie("instructional_buttons");
while (!HasScaleformMovieLoaded(scaleform))
{
    await Delay(0);
}
SetScaleformMovieAsNoLongerNeeded(ref scaleform);
```
