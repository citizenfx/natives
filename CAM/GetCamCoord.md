---
ns: CAM
---

## GET_CAM_COORD

```c
// 0xBAC038F7459AE5AE 0x7C40F09C
Vector3 GET_CAM_COORD(Cam cam);
```

Returns the world position of the specified camera. The camera must exist; check with [DOES_CAM_EXIST](#_0xA7A932170592B50E) first. Use [GET_CAM_ROT](#_0x7D304C1C955E3E12) and [GET_CAM_FOV](#_0xC3330A45CCCDB26A) to also read the camera's orientation and field of view.

## Parameters

* **cam**: The camera handle to get the position of.

## Return value

The camera's world position as a `vector3`.

## Examples

```lua
local cam = CreateCam("DEFAULT_SCRIPTED_CAMERA", false)
local coords = GetCamCoord(cam)
print(coords.x, coords.y, coords.z)
```

```js
const cam = CreateCam("DEFAULT_SCRIPTED_CAMERA", false);
const coords = GetCamCoord(cam);
console.log(coords[0], coords[1], coords[2]);
```

```cs
int cam = CreateCam("DEFAULT_SCRIPTED_CAMERA", false);
Vector3 coords = GetCamCoord(cam);
Debug.WriteLine($"{coords.X} {coords.Y} {coords.Z}");
```
