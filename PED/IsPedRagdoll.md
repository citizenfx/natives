---
ns: PED
---

## IS_PED_RAGDOLL

```c
// 0x47E4E977581C5B55 0xC833BBE1
BOOL IS_PED_RAGDOLL(Ped ped);
```

Returns whether the specified ped is currently in a ragdoll state, for example after falling, being hit by a vehicle, or being ragdolled with [SET_PED_TO_RAGDOLL](#_0xAE99FB955581844A). Use this to check the state before applying forces or starting tasks.

## Parameters

* **ped**: The ped to check.

## Return value

Returns `true` if the ped is currently ragdolled, `false` otherwise.

## Examples

```lua
local isRagdoll = IsPedRagdoll(PlayerPedId())
```

```js
const isRagdoll = IsPedRagdoll(PlayerPedId());
```

```cs
bool isRagdoll = IsPedRagdoll(PlayerPedId());
```
