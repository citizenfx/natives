---
ns: PED
---

## SET_PED_ARMOUR

```c
// 0xCEA04D83135264CC 0x4E3A0CC4
void SET_PED_ARMOUR(Ped ped, int amount);
```

Sets the armour value of the specified ped. The amount is typically between 0 and 100, but higher values are supported. Set it to 0 to remove the ped's armour. Use [GET_PED_ARMOUR](#_0x9483AF821605B1D8) to read the current armour, and [SET_PED_MAX_HEALTH](#_0xF5F6378C4F3419D3) to change the ped's maximum health.

## Parameters

* **ped**: The ped to set the armour of.
* **amount**: The armour value to set, typically between 0 and 100.

## Examples

```lua
SetPedArmour(PlayerPedId(), 100)
```

```js
SetPedArmour(PlayerPedId(), 100);
```

```cs
SetPedArmour(PlayerPedId(), 100);
```
