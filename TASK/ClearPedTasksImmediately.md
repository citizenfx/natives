---
ns: TASK
---

## CLEAR_PED_TASKS_IMMEDIATELY

```c
// 0xAAA34F8A7CB32098 0xBC045625
void CLEAR_PED_TASKS_IMMEDIATELY(Ped ped);
```

Stops the ped's current task immediately, without blending out of the current animation. Unlike [CLEAR_PED_TASKS](#_0xE1EF3C1216AFF2CD), which lets the current task end normally, this hard-stops the ped so their task state is clean right away. Use it before teleporting a ped or when the ped is ragdolled, where a normal clear would not take effect.

## Parameters

* **ped**: The ped to stop immediately.

## Examples

```lua
-- Stop the player's ped immediately
ClearPedTasksImmediately(PlayerPedId())
```

```js
// Stop the player's ped immediately
ClearPedTasksImmediately(PlayerPedId());
```

```cs
// Stop the player's ped immediately
ClearPedTasksImmediately(PlayerPedId());
```
