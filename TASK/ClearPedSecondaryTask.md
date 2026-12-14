---
ns: TASK
---

## CLEAR_PED_SECONDARY_TASK

```c
// 0x176CECF6F920D707 0xA635F451
void CLEAR_PED_SECONDARY_TASK(Ped ped);
```

Clears the ped's current secondary task, such as a gesture or upper-body animation, without interrupting its primary movement task. Use this before giving the ped a new task that would conflict with it. To stop all of a ped's tasks, use [CLEAR_PED_TASKS](#_0xE1EF3C1216AFF2CD) or [CLEAR_PED_TASKS_IMMEDIATELY](#_0xAAA34F8A7CB32098).

## Parameters

* **ped**: The ped whose secondary task to clear.

## Examples

```lua
ClearPedSecondaryTask(PlayerPedId())
```

```js
ClearPedSecondaryTask(PlayerPedId());
```

```cs
ClearPedSecondaryTask(PlayerPedId());
```
