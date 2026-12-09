---
ns: TASK
---

## GET_IS_TASK_ACTIVE

```c
// 0xB0760331C7AA4155 0x86FDDF55
BOOL GET_IS_TASK_ACTIVE(Ped ped, int taskIndex);
```

Returns whether a task of the given type is currently active on the ped. `taskIndex` is a task type index from the [eTaskTypeIndex](https://alloc8or.re/gta5/doc/enums/eTaskTypeIndex.txt) enum.

## Parameters

* **ped**: The ped to check.
* **taskIndex**: The task type index to check for. For example, `2` checks for `CTaskExitVehicle`.

## Return value

`true` if a task of the specified type is active on the ped.

## Examples

```lua
local isExitingVehicle = GetIsTaskActive(PlayerPedId(), 2)
```

```js
const isExitingVehicle = GetIsTaskActive(PlayerPedId(), 2);
```

```cs
bool isExitingVehicle = GetIsTaskActive(PlayerPedId(), 2);
```
