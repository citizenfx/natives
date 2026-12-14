---
ns: WEAPON
---

## SET_CURRENT_PED_WEAPON

```c
// 0xADF692B254977C0C 0xB8278882
void SET_CURRENT_PED_WEAPON(Ped ped, Hash weaponHash, BOOL bForceInHand);
```

Sets the ped's currently selected weapon. The ped must already have the weapon, for example from [GIVE_WEAPON_TO_PED](#_0xBF0FD6E56C964FCB).

## Parameters

* **ped**: The ped whose selected weapon to change.
* **weaponHash**: The weapon to select, for example `GetHashKey("WEAPON_PISTOL")`.
* **bForceInHand**: If `true`, the weapon is drawn and placed in the ped's hands; if `false`, it is only selected as the current weapon.

## Examples

```lua
local ped = PlayerPedId()
local weaponHash = GetHashKey("WEAPON_PISTOL")
GiveWeaponToPed(ped, weaponHash, 250, false, false)
SetCurrentPedWeapon(ped, weaponHash, true)
```

```js
const ped = PlayerPedId();
const weaponHash = GetHashKey("WEAPON_PISTOL");
GiveWeaponToPed(ped, weaponHash, 250, false, false);
SetCurrentPedWeapon(ped, weaponHash, true);
```

```cs
using static CitizenFX.Core.Native.API;

int ped = PlayerPedId();
uint weaponHash = (uint)GetHashKey("WEAPON_PISTOL");
GiveWeaponToPed(ped, weaponHash, 250, false, false);
SetCurrentPedWeapon(ped, weaponHash, true);
```
