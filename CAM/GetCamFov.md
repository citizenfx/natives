---
ns: CAM
---

## GET_CAM_FOV

```c
// 0xC3330A45CCCDB26A 0xD6E9FCF5
float GET_CAM_FOV(Cam cam);
```

Gets the field of view (FOV) of the specified camera, in degrees. The FOV controls how wide the camera's viewing angle is; a higher value shows more of the scene. See [SET_CAM_FOV](#_0xB13C14F66A00D047).

## Parameters

* **cam**: The camera whose field of view to return.

## Return value

The camera's field of view, in degrees.

## Examples

```lua
local cam = CreateCam("DEFAULT_SCRIPTED_CAMERA", true)
local fov = GetCamFov(cam)
print("Camera FOV: " .. fov)
```

```js
const cam = CreateCam("DEFAULT_SCRIPTED_CAMERA", true);
const fov = GetCamFov(cam);
console.log(`Camera FOV: ${fov}`);
```

```cs
using static CitizenFX.Core.Native.API;

int cam = CreateCam("DEFAULT_SCRIPTED_CAMERA", true);
float fov = GetCamFov(cam);
Debug.WriteLine($"Camera FOV: {fov}");
```
