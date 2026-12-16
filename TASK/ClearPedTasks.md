---
ns: TASK
---

## CLEAR_PED_TASKS

```c
// 0xE1EF3C1216AFF2CD 0xDE3316AB
void CLEAR_PED_TASKS(Ped ped);
```

Stops the ped's current task and clears their task queue. The current task ends normally, so the ped blends out of any animation they are playing rather than stopping instantly. Use [CLEAR_PED_TASKS_IMMEDIATELY](#_0xAAA34F8A7CB32098) to stop the ped immediately instead.

## Parameters

* **ped**: The ped to clear the tasks of.

## Examples

```lua
-- Stop whatever the player's ped is currently doing
ClearPedTasks(PlayerPedId())
```

```js
// Stop whatever the player's ped is currently doing
ClearPedTasks(PlayerPedId());
```

```cs
// Stop whatever the player's ped is currently doing
ClearPedTasks(PlayerPedId());
```
