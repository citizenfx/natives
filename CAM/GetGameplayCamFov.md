---
ns: CAM
---

## GET_GAMEPLAY_CAM_FOV

```c
// 0x65019750A0324133 0x4D6B3BFA
float GET_GAMEPLAY_CAM_FOV();
```

Gets the field of view of the gameplay camera (the follow camera the player controls in third or first person), in degrees.

## Return value

The field of view of the gameplay camera, in degrees.

## Examples

```lua
local fov = GetGameplayCamFov()
print("Gameplay camera FOV: " .. fov)
```

```js
const fov = GetGameplayCamFov();
console.log(`Gameplay camera FOV: ${fov}`);
```

```cs
using static CitizenFX.Core.Native.API;

float fov = GetGameplayCamFov();
Debug.WriteLine($"Gameplay camera FOV: {fov}");
```
