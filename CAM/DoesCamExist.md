---
ns: CAM
---

## DOES_CAM_EXIST

```c
// 0xA7A932170592B50E 0x1EF89DC0
BOOL DOES_CAM_EXIST(Cam cam);
```

Checks whether a camera with the specified handle exists. Camera handles are created with [CREATE_CAM](#_0xC3981DCE61D9E13F) or [CREATE_CAM_WITH_PARAMS](#_0xB51194800B257161), and become invalid once destroyed with [DESTROY_CAM](#_0x865908C81A2C22E9).

## Parameters

* **cam**: The camera handle to check.

## Return value

`true` if the camera exists, otherwise `false`.

## Examples

```lua
local cam = CreateCam("DEFAULT_SCRIPTED_CAMERA", true)
print(DoesCamExist(cam)) -- prints true
DestroyCam(cam, true)
print(DoesCamExist(cam)) -- prints false
```

```js
const cam = CreateCam("DEFAULT_SCRIPTED_CAMERA", true);
console.log(DoesCamExist(cam)); // prints true
DestroyCam(cam, true);
console.log(DoesCamExist(cam)); // prints false
```

```cs
int cam = CreateCam("DEFAULT_SCRIPTED_CAMERA", true);
Debug.WriteLine(DoesCamExist(cam)); // prints True
DestroyCam(cam, true);
Debug.WriteLine(DoesCamExist(cam)); // prints False
```
