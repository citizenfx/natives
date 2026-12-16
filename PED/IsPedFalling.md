---
ns: PED
---

## IS_PED_FALLING

```c
// 0xFB92A102F1C4DFA3 0xABF77334
BOOL IS_PED_FALLING(Ped ped);
```

Returns whether the specified ped is currently falling through the air, for example after jumping or walking off a ledge. A ragdolled ped is reported by [IS_PED_RAGDOLL](#_0x47E4E977581C5B55) instead.

## Parameters

* **ped**: The ped to check.

## Return value

True if the ped is falling, false otherwise.

## Examples

```lua
local isFalling = IsPedFalling(PlayerPedId())
```

```js
const isFalling = IsPedFalling(PlayerPedId());
```

```cs
bool isFalling = IsPedFalling(PlayerPedId());
```
