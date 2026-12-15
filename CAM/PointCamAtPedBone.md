---
ns: CAM
---

## POINT_CAM_AT_PED_BONE

```c
// 0x68B2B5F33BA63C41 0x09F47049
void POINT_CAM_AT_PED_BONE(Cam cam, Ped ped, int boneIndex, float x, float y, float z, BOOL p6);
```

Aims the camera at a bone on the specified ped, so the camera looks at that bone's position offset by `x`, `y` and `z`. Use it together with [ATTACH_CAM_TO_PED_BONE](#_0x61A3DBA14AB7F411) to build a camera that follows a specific part of a ped.

## Parameters

* **cam**: The camera to aim.
* **ped**: The ped whose bone to aim at.
* **boneIndex**: The ped bone to aim at, as a bone ID (for example `31086` for the head, `11816` for the pelvis or `57005` for the right forearm).
* **x**: The X offset from the bone's position.
* **y**: The Y offset from the bone's position.
* **z**: The Z offset from the bone's position.
* **p6**: Pass `true`. The game always passes `true`; its exact effect is unverified.

## Examples

```lua
local ped = PlayerPedId()
local cam = CreateCam("DEFAULT_SCRIPTED_CAMERA", true)
AttachCamToPedBone(cam, ped, 31086, 0.0, 0.0, 0.6, true)
PointCamAtPedBone(cam, ped, 31086, 0.0, 0.0, 0.0, true)
RenderScriptCams(true, true, 1000, true, false)
```

```js
const ped = PlayerPedId();
const cam = CreateCam("DEFAULT_SCRIPTED_CAMERA", true);
AttachCamToPedBone(cam, ped, 31086, 0.0, 0.0, 0.6, true);
PointCamAtPedBone(cam, ped, 31086, 0.0, 0.0, 0.0, true);
RenderScriptCams(true, true, 1000, true, false);
```

```cs
int ped = PlayerPedId();
int cam = CreateCam("DEFAULT_SCRIPTED_CAMERA", true);
AttachCamToPedBone(cam, ped, 31086, 0.0f, 0.0f, 0.6f, true);
PointCamAtPedBone(cam, ped, 31086, 0.0f, 0.0f, 0.0f, true);
RenderScriptCams(true, true, 1000, true, false);
```
