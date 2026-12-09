---
ns: PED
---

## SET_PED_KEEP_TASK

```c
// 0x971D38760FBC02EF 0xA7EC79CE
void SET_PED_KEEP_TASK(Ped ped, BOOL toggle);
```

Sets whether the ped keeps its current script task when the script that assigned it terminates. With `toggle` set to `true` the ped continues the task after the assigning script ends; with `false` the task is cleared as normal.

## Parameters

* **ped**: The ped to affect.
* **toggle**: `true` to keep the ped's current task after the assigning script ends, `false` to allow it to be cleared.

## Examples

```lua
local ped = PlayerPedId()

-- Keep the ped's current task after this script stops.
SetPedKeepTask(ped, true)
```

```js
const ped = PlayerPedId();

// Keep the ped's current task after this script stops.
SetPedKeepTask(ped, true);
```

```cs
int ped = PlayerPedId();

// Keep the ped's current task after this script stops.
SetPedKeepTask(ped, true);
```
