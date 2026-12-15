---
ns: CAM
---

## SET_CAM_FOV

```c
// 0xB13C14F66A00D047 0xD3D5D74F
void SET_CAM_FOV(Cam cam, float fieldOfView);
```

Sets the field of view of a camera, in degrees. A larger value gives a wider view (more zoomed out) and a smaller value gives a narrower view (more zoomed in). The value is clamped between `1.0` and `130.0`.

```
NativeDB Introduced: v323
```

## Parameters

* **cam**: The camera whose field of view to set.
* **fieldOfView**: The field of view in degrees, from `1.0` (narrow) to `130.0` (wide).

## Examples

```lua
local cam = CreateCam("DEFAULT_SCRIPTED_CAMERA", true)
SetCamFov(cam, 90.0) -- wide view
SetCamFov(cam, 20.0) -- narrow, zoomed in view
```

```js
const cam = CreateCam("DEFAULT_SCRIPTED_CAMERA", true);
SetCamFov(cam, 90.0); // wide view
SetCamFov(cam, 20.0); // narrow, zoomed in view
```

```cs
int cam = CreateCam("DEFAULT_SCRIPTED_CAMERA", true);
SetCamFov(cam, 90.0f); // wide view
SetCamFov(cam, 20.0f); // narrow, zoomed in view
```
