---
ns: PED
---

## SET_CAN_ATTACK_FRIENDLY

```c
// 0xB3B1CB349FF9C75D 0x47C60963
void SET_CAN_ATTACK_FRIENDLY(Ped ped, BOOL toggle, BOOL p2);
```

Sets whether the ped can attack peds in friendly relationship groups. When enabled, the ped can target and shoot peds whose relationship group is friendly to its own.

## Parameters

* **ped**: The ped to affect.
* **toggle**: `true` to allow the ped to attack friendly peds, `false` to prevent it.
* **p2**: Purpose unknown. Typically `false`.

## Examples

```lua
local ped = PlayerPedId()

-- Allow the ped to attack friendly peds.
SetCanAttackFriendly(ped, true, false)
```

```js
const ped = PlayerPedId();

// Allow the ped to attack friendly peds.
SetCanAttackFriendly(ped, true, false);
```

```cs
int ped = PlayerPedId();

// Allow the ped to attack friendly peds.
SetCanAttackFriendly(ped, true, false);
```
