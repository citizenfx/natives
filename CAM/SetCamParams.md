---
ns: CAM
---

## SET_CAM_PARAMS

```c
// 0xBFD8727AEA3CCEBA 0x2167CEBF
void SET_CAM_PARAMS(Cam cam, float posX, float posY, float posZ, float rotX, float rotY, float rotZ, float fieldOfView, int transitionSpeed, int p9, int p10, int rotationOrder);
```

Sets the position, rotation and field of view of a scripted camera. When `transitionSpeed` is `0` the new values are applied instantly; otherwise the camera eases to them over that many milliseconds.

## Parameters

* **cam**: The scripted camera to modify.
* **posX**: The x position of the camera.
* **posY**: The y position of the camera.
* **posZ**: The z position of the camera.
* **rotX**: The x rotation of the camera, in degrees.
* **rotY**: The y rotation of the camera, in degrees.
* **rotZ**: The z rotation of the camera, in degrees.
* **fieldOfView**: The field of view of the camera, in degrees.
* **transitionSpeed**: The duration of the transition to the new values, in milliseconds. `0` applies the values instantly.
* **p9**: Purpose unknown. Typically `1`, usually paired with a `p10` value of `1`; other values are `0`, `2` and `3`.
* **p10**: Purpose unknown. Typically `1`; other values are `0`, `2` and `3`.
* **rotationOrder**: The order of rotation, see [`GET_ENTITY_ROTATION`](#_0xAFBD61CC738D9EB9).

## Examples

```lua
-- This recreates the heli camera transition from finale_heist2a.c
local cam = CreateCameraWithParams('DEFAULT_SCRIPTED_CAMERA', -1659.574, -707.8544, 29.23778, -7.422939, 0.059666, -117.3886, 43.0557, false, 2)
SetCamActive(cam, true)
RenderScriptCams(true, false, 3000, true, false, false)
SetCamParams(cam, -1660.919, -710.7487, 28.88381, -7.50235, 0.059666, -111.7328, 43.0557, 9100, 0, 0, 2);
```

```js
// This recreates the heli camera transition from finale_heist2a.c
let cam = CreateCameraWithParams('DEFAULT_SCRIPTED_CAMERA', -1659.574, -707.8544, 29.23778, -7.422939, 0.059666, -117.3886, 43.0557, false, 2)
SetCamActive(cam, true)
RenderScriptCams(true, false, 3000, true, false, false)
SetCamParams(cam, -1660.919, -710.7487, 28.88381, -7.50235, 0.059666, -111.7328, 43.0557, 9100, 0, 0, 2);
```

```cs
using static CitizenFX.Core.Native.API;

// This recreates the heli camera transition from finale_heist2a.c
int cam = CreateCameraWithParams("DEFAULT_SCRIPTED_CAMERA", -1659.574f, -707.8544f, 29.23778f, -7.422939f, 0.059666f, -117.3886f, 43.0557f, false, 2);
SetCamActive(cam, true);
RenderScriptCams(true, false, 3000, true, false, false);
SetCamParams(cam, -1660.919f, -710.7487f, 28.88381f, -7.50235f, 0.059666f, -111.7328f, 43.0557f, 9100, 0, 0, 2);
```
