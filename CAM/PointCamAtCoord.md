---
ns: CAM
---

## POINT_CAM_AT_COORD

```c
// 0xF75497BB865F0803 0x914BC21A
void POINT_CAM_AT_COORD(Cam cam, float x, float y, float z);
```

Points the specified camera at a world coordinate. Calling this again replaces the camera's current aim target immediately. To aim at an entity or a ped bone instead, use [POINT_CAM_AT_ENTITY](#_0x5640BFF86B16E8DC) or [POINT_CAM_AT_PED_BONE](#_0x68B2B5F33BA63C41).

## Parameters

* **cam**: The camera handle to aim.
* **x**: The world X coordinate to point the camera at.
* **y**: The world Y coordinate to point the camera at.
* **z**: The world Z coordinate to point the camera at.

## Examples

```lua
local coords = vector3(402.99, -998.02, -99.00)
local cam = CreateCamWithParams("DEFAULT_SCRIPTED_CAMERA", coords.x, coords.y, coords.z, 0.00, 0.00, 0.00, 50.00, false, 0)
PointCamAtCoord(cam, coords.x, coords.y, coords.z)
```

```js
const coords = [402.99, -998.02, -99.00];
const cam = CreateCamWithParams("DEFAULT_SCRIPTED_CAMERA", coords[0], coords[1], coords[2], 0.00, 0.00, 0.00, 50.00, false, 0);
PointCamAtCoord(cam, coords[0], coords[1], coords[2]);
```

```cs
Vector3 coords = new Vector3(402.99f, -998.02f, -99.00f);
int cam = CreateCamWithParams("DEFAULT_SCRIPTED_CAMERA", coords.X, coords.Y, coords.Z, 0.00f, 0.00f, 0.00f, 50.00f, false, 0);
PointCamAtCoord(cam, coords.X, coords.Y, coords.Z);
```
