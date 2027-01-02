---
ns: CAM
---

## GET_GAMEPLAY_CAM_RELATIVE_PITCH

```c
// 0x3A6867B4845BEDA2 0xFC5A4946
float GET_GAMEPLAY_CAM_RELATIVE_PITCH();
```

## Return value

Returns the relative pitch of the gameplay camera

## Examples

```lua
local pitch = GetGameplayCamRelativePitch()
print("LocalPlayer pitch: " .. pitch)
```
