---
ns: CAM
---

## GET_GAMEPLAY_CAM_COORD

```c
// 0x14D6F5678D8F1B37 0x9388CF79
Vector3 GET_GAMEPLAY_CAM_COORD();
```

Gets the world position of the gameplay camera (the follow camera the player controls in third or first person).

## Return value

The world coordinates of the gameplay camera.

## Examples

```lua
local camCoord = GetGameplayCamCoord()
print("Gameplay camera position: " .. camCoord.x .. ", " .. camCoord.y .. ", " .. camCoord.z)
```

```js
const camCoord = GetGameplayCamCoord();
console.log(`Gameplay camera position: x: ${camCoord.x}, y: ${camCoord.y}, z: ${camCoord.z}`);
```

```cs
using static CitizenFX.Core.Native.API;

Vector3 camCoord = GetGameplayCamCoord();
Debug.WriteLine($"Gameplay camera position: x: {camCoord.X}, y: {camCoord.Y}, z: {camCoord.Z}");
```
