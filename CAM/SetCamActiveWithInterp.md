---
ns: CAM
---

## SET_CAM_ACTIVE_WITH_INTERP

```c
// 0x9FBDA379383A52A4 0x7983E7F0
void SET_CAM_ACTIVE_WITH_INTERP(Cam camTo, Cam camFrom, int duration, int easeLocation, int easeRotation);
```

Switches the active camera from `camFrom` to `camTo`, interpolating between their positions and rotations over `duration` milliseconds. This is the smooth counterpart to [SET_CAM_ACTIVE](#_0x026FB97D0A425F84), which switches cameras instantly.

## Parameters

* **camTo**: The camera to switch to.
* **camFrom**: The camera to switch from.
* **duration**: The interpolation time in milliseconds.
* **easeLocation**: The easing curve applied to the position interpolation. `0` is linear; larger values such as `1`, `2`, `3` or `15` produce smoother acceleration and deceleration.
* **easeRotation**: The easing curve applied to the rotation interpolation, with the same value range as `easeLocation`.

## Examples

```lua
local camFrom = CreateCam("DEFAULT_SCRIPTED_CAMERA", true)
SetCamCoord(camFrom, 100.0, 100.0, 50.0)
local camTo = CreateCam("DEFAULT_SCRIPTED_CAMERA", false)
SetCamCoord(camTo, 0.0, 0.0, 50.0)
SetCamActiveWithInterp(camTo, camFrom, 1000, 1, 1)
```

```js
const camFrom = CreateCam("DEFAULT_SCRIPTED_CAMERA", true);
SetCamCoord(camFrom, 100.0, 100.0, 50.0);
const camTo = CreateCam("DEFAULT_SCRIPTED_CAMERA", false);
SetCamCoord(camTo, 0.0, 0.0, 50.0);
SetCamActiveWithInterp(camTo, camFrom, 1000, 1, 1);
```

```cs
int camFrom = CreateCam("DEFAULT_SCRIPTED_CAMERA", true);
SetCamCoord(camFrom, 100.0f, 100.0f, 50.0f);
int camTo = CreateCam("DEFAULT_SCRIPTED_CAMERA", false);
SetCamCoord(camTo, 0.0f, 0.0f, 50.0f);
SetCamActiveWithInterp(camTo, camFrom, 1000, 1, 1);
```
