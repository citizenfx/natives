---
ns: CAM
---

## GET_GAMEPLAY_CAM_RELATIVE_HEADING

```c
// 0x743607648ADD4587 0xCAF839C2
float GET_GAMEPLAY_CAM_RELATIVE_HEADING();
```

Gets the gameplay camera's heading relative to the direction the player ped is facing, in degrees. A value of 0 means the camera faces the same direction as the ped; the returned value is roughly in the range -180 to 180.

## Return value

The gameplay camera's heading relative to the player ped, in degrees.

## Examples

```lua
local relativeHeading = GetGameplayCamRelativeHeading()
print("Relative camera heading: " .. relativeHeading)
```

```js
const relativeHeading = GetGameplayCamRelativeHeading();
console.log(`Relative camera heading: ${relativeHeading}`);
```

```cs
using static CitizenFX.Core.Native.API;

float relativeHeading = GetGameplayCamRelativeHeading();
Debug.WriteLine($"Relative camera heading: {relativeHeading}");
```
