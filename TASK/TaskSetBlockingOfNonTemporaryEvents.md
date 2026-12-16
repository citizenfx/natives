---
ns: TASK
---

## TASK_SET_BLOCKING_OF_NON_TEMPORARY_EVENTS

```c
// 0x90D2156198831D69 0x1B54FB6B
void TASK_SET_BLOCKING_OF_NON_TEMPORARY_EVENTS(Ped ped, BOOL toggle);
```

Makes the ped ignore non-temporary events, such as gunfire, explosions, dead bodies, and being attacked. The ped keeps performing their current or scripted tasks instead of fleeing or reacting to these events. Because this is applied through the task system, calling it causes the ped to briefly stop. Use [SET_BLOCKING_OF_NON_TEMPORARY_EVENTS](#_0x9F8AA94D6D97DBF4) to set the same state as a ped flag instead.

## Parameters

* **ped**: The ped to modify.
* **toggle**: `true` to make the ped ignore non-temporary events, `false` to restore normal reactions.

## Examples

```lua
-- Make the player's ped ignore gunfire and other ambient events
TaskSetBlockingOfNonTemporaryEvents(PlayerPedId(), true)
```

```js
// Make the player's ped ignore gunfire and other ambient events
TaskSetBlockingOfNonTemporaryEvents(PlayerPedId(), true);
```

```cs
// Make the player's ped ignore gunfire and other ambient events
TaskSetBlockingOfNonTemporaryEvents(PlayerPedId(), true);
```
