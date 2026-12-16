---
ns: CAM
---

## DESTROY_CAM

```c
// 0x865908C81A2C22E9 0xC39302BD
void DESTROY_CAM(Cam cam, BOOL bScriptHostCam);
```

Destroys a camera previously created with [CREATE_CAM](#_0xC3981DCE61D9E13F), freeing it so its handle is no longer valid.

## Parameters

* **cam**: The camera handle to destroy.
* **bScriptHostCam**: Whether the camera should only be destroyed if it belongs to the calling script. Pass `true` when your script created and owns the camera, and `false` to destroy the camera without that check.

## Examples

```lua
local cam = CreateCam("DEFAULT_SCRIPTED_CAMERA", true)
DestroyCam(cam, false)
cam = 0
```

```js
let cam = CreateCam("DEFAULT_SCRIPTED_CAMERA", true);
DestroyCam(cam, false);
cam = undefined;
```

```cs
int cam = CreateCam("DEFAULT_SCRIPTED_CAMERA", true);
DestroyCam(cam, false);
cam = 0;
```
