---
ns: CAM
---

## SET_CAM_ACTIVE

```c
// 0x026FB97D0A425F84 0x064659C2
void SET_CAM_ACTIVE(Cam cam, BOOL active);
```

Sets whether the specified camera is the active script camera. Only one camera can be active at a time; activating another camera deactivates the previous one. To actually switch the viewport to the script camera, also call [RENDER_SCRIPT_CAMS](#_0x07E5B515DB0636FC) with `true`. To blend between cameras instead of switching instantly, use [SET_CAM_ACTIVE_WITH_INTERP](#_0x9FBDA379383A52A4).

## Parameters

* **cam**: The camera handle to activate or deactivate.
* **active**: `true` to make the camera active, or `false` to deactivate it.

## Examples

```lua
local cam = CreateCam("DEFAULT_SCRIPTED_CAMERA", false)
SetCamActive(cam, true)
```

```js
const cam = CreateCam("DEFAULT_SCRIPTED_CAMERA", false);
SetCamActive(cam, true);
```

```cs
int cam = CreateCam("DEFAULT_SCRIPTED_CAMERA", false);
SetCamActive(cam, true);
```
