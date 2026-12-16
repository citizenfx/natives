---
ns: WEAPON
---

## SET_PED_DROPS_WEAPON

```c
// 0x6B7513D9966FBEC0 0x3D3329FA
void SET_PED_DROPS_WEAPON(Ped ped);
```

Makes the ped drop the weapon they are currently holding as a pickup on the ground, where it can be picked up by another ped or the player. This is typically used to disarm a ped before removing their weapons, making them surrender, or staging a cutscene.

This drops the current weapon immediately. Use [SET_PED_DROPS_WEAPONS_WHEN_DEAD](#_0x476AE72C1D19D1A8) instead to make a ped drop their weapons only when they die. To drop a specific weapon from the ped's inventory regardless of what they are holding, use [SET_PED_DROPS_INVENTORY_WEAPON](#_0x208A1888007FC0E6).

## Parameters

* **ped**: The ped to drop their current weapon. Usually an NPC you are disarming.

## Examples

```lua
-- Make the player's ped drop the weapon they are holding
SetPedDropsWeapon(PlayerPedId())
```

```js
// Make the player's ped drop the weapon they are holding
SetPedDropsWeapon(PlayerPedId());
```

```cs
// Make the player's ped drop the weapon they are holding
SetPedDropsWeapon(PlayerPedId());
```
