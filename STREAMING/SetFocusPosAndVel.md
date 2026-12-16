---
ns: STREAMING
aliases: ["_SET_FOCUS_AREA"]
---

## SET_FOCUS_POS_AND_VEL

```c
// 0xBB7454BAFF08FE25 0x14680A60
void SET_FOCUS_POS_AND_VEL(float x, float y, float z, float offsetX, float offsetY, float offsetZ);
```

Overrides the streaming focus point to a fixed position. The first three parameters are the position to focus on, and the last three are the velocity of that focus point, which is almost always `0.0`. Reset the focus with [CLEAR_FOCUS](#_0x31B73D1EA9F01DA2).

## Parameters

* **x**: The focus position on the X axis.
* **y**: The focus position on the Y axis.
* **z**: The focus position on the Z axis.
* **offsetX**: The focus velocity on the X axis. Usually `0.0`.
* **offsetY**: The focus velocity on the Y axis. Usually `0.0`.
* **offsetZ**: The focus velocity on the Z axis. Usually `0.0`.

## Examples

```lua
local coords = GetEntityCoords(PlayerPedId())
SetFocusPosAndVel(coords.x, coords.y, coords.z, 0.0, 0.0, 0.0)
Wait(1000)
ClearFocus()
```

```js
const [x, y, z] = GetEntityCoords(PlayerPedId(), false);
SetFocusPosAndVel(x, y, z, 0.0, 0.0, 0.0);
await Delay(1000);
ClearFocus();
```

```cs
Vector3 coords = GetEntityCoords(PlayerPedId(), false);
SetFocusPosAndVel(coords.X, coords.Y, coords.Z, 0.0f, 0.0f, 0.0f);
await BaseScript.Delay(1000);
ClearFocus();
```
