---
ns: CAM
---

## IS_SCREEN_FADED_IN

```c
// 0x5A859503B0C08678 0x4F37276D
BOOL IS_SCREEN_FADED_IN();
```

Returns whether the screen is fully faded in, i.e. fully visible and not currently fading. Returns `false` while the screen is faded out or while a [DO_SCREEN_FADE_IN](#_0xD4E8E24955024033) or [DO_SCREEN_FADE_OUT](#_0x891B5B39AC6302AF) is still in progress, and `true` only once the screen is fully shown.

## Return value

`true` if the screen is fully visible, `false` if it is faded out or still fading in or out.

## Examples

```lua
if IsScreenFadedIn() then
    print("The screen is fully faded in")
end
```

```js
if (IsScreenFadedIn()) {
    console.log("The screen is fully faded in");
}
```

```cs
using static CitizenFX.Core.Native.API;

if (IsScreenFadedIn())
{
    Debug.WriteLine("The screen is fully faded in");
}
```
