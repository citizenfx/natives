---
ns: CAM
aliases: ["_GET_GAMEPLAY_CAM_COORDS"]
---

## GET_FINAL_RENDERED_CAM_COORD

```c
// 0xA200EB1EE790F448 0x9C84BDA0
Vector3 GET_FINAL_RENDERED_CAM_COORD();
```

Gets the world position of the camera that is actually being rendered this frame. This can differ from the [GET_GAMEPLAY_CAM_COORD](#_0x14D6F5678D8F1B37) position during camera transitions, cutscenes, or while a scripted camera is active, since it reflects the camera ultimately used for rendering.

## Return value

The world coordinates of the final rendered camera.

## Examples

```lua
local camCoord = GetFinalRenderedCamCoord()
print("Rendered camera position: " .. camCoord.x .. ", " .. camCoord.y .. ", " .. camCoord.z)
```

```js
const camCoord = GetFinalRenderedCamCoord();
console.log(`Rendered camera position: x: ${camCoord.x}, y: ${camCoord.y}, z: ${camCoord.z}`);
```

```cs
using static CitizenFX.Core.Native.API;

Vector3 camCoord = GetFinalRenderedCamCoord();
Debug.WriteLine($"Rendered camera position: x: {camCoord.X}, y: {camCoord.Y}, z: {camCoord.Z}");
```
