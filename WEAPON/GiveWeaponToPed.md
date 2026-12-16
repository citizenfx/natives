---
ns: WEAPON
---

## GIVE_WEAPON_TO_PED

```c
// 0xBF0FD6E56C964FCB 0xC4D88A85
void GIVE_WEAPON_TO_PED(Ped ped, Hash weaponHash, int ammoCount, BOOL isHidden, BOOL bForceInHand);
```

Gives a weapon to a ped with the specified amount of ammo.

## Parameters

* **ped**: The ped to give the weapon to.
* **weaponHash**: The weapon to give, for example `GetHashKey("WEAPON_PISTOL")`.
* **ammoCount**: The amount of ammo to give the weapon, or `-1` to give it with a full ammo reserve.
* **isHidden**: If `true`, the weapon is hidden from the ped's weapon wheel.
* **bForceInHand**: If `true`, the weapon is drawn and placed in the ped's hands.

## Examples

```lua
local ped = PlayerPedId()
GiveWeaponToPed(ped, GetHashKey("WEAPON_PISTOL"), 250, false, false)
```

```js
const ped = PlayerPedId();
GiveWeaponToPed(ped, GetHashKey("WEAPON_PISTOL"), 250, false, false);
```

```cs
int ped = PlayerPedId();
GiveWeaponToPed(ped, (uint)GetHashKey("WEAPON_PISTOL"), 250, false, false);
```
