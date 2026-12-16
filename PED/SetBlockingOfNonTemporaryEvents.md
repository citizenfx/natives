---
ns: PED
---

## SET_BLOCKING_OF_NON_TEMPORARY_EVENTS

```c
// 0x9F8AA94D6D97DBF4 0xDFE34E4A
void SET_BLOCKING_OF_NON_TEMPORARY_EVENTS(Ped ped, BOOL toggle);
```

Blocks or unblocks non-temporary events for the ped. Non-temporary events are ambient events, such as wandering or reacting to nearby activity; while blocking is enabled the ped ignores them and continues its current task. Directly assigned tasks and other temporary events are unaffected.

This native sets the flag directly. [TASK_SET_BLOCKING_OF_NON_TEMPORARY_EVENTS](#_0x90D2156198831D69) applies the same setting as a task.

## Parameters

* **ped**: The ped to affect.
* **toggle**: `true` to block non-temporary events, `false` to allow them again.

## Examples

```lua
local ped = PlayerPedId()

-- Stop the ped from reacting to ambient events.
SetBlockingOfNonTemporaryEvents(ped, true)
```

```js
const ped = PlayerPedId();

// Stop the ped from reacting to ambient events.
SetBlockingOfNonTemporaryEvents(ped, true);
```

```cs
int ped = PlayerPedId();

// Stop the ped from reacting to ambient events.
SetBlockingOfNonTemporaryEvents(ped, true);
```
