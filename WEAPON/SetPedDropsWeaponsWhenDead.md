---
ns: WEAPON
---

## SET_PED_DROPS_WEAPONS_WHEN_DEAD

```c
// 0x476AE72C1D19D1A8 0x8A444056
void SET_PED_DROPS_WEAPONS_WHEN_DEAD(Ped ped, BOOL toggle);
```

Sets whether the ped drops their current weapon when they die. Pass `false` to prevent the weapon from being dropped on death.

This only controls the weapon being dropped on death; to force the ped to drop their weapon immediately, use [SET_PED_DROPS_WEAPON](#_0x6B7513D9966FBEC0).

## Parameters

* **ped**: The ped to apply the setting to.
* **toggle**: `true` to allow the ped to drop their weapon when they die, `false` to prevent it.

## Examples

```lua
local ped = PlayerPedId()

SetPedDropsWeaponsWhenDead(ped, false) -- the ped keeps their weapon when killed
```

```js
const ped = PlayerPedId();

SetPedDropsWeaponsWhenDead(ped, false); // the ped keeps their weapon when killed
```

```cs
int ped = PlayerPedId();

SetPedDropsWeaponsWhenDead(ped, false); // the ped keeps their weapon when killed
```
