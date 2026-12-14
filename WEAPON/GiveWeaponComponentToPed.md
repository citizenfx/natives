---
ns: WEAPON
---

## GIVE_WEAPON_COMPONENT_TO_PED

```c
// 0xD966D51AA5B28BB9 0x3E1E286D
void GIVE_WEAPON_COMPONENT_TO_PED(Ped ped, Hash weaponHash, Hash componentHash);
```

Gives a weapon component (attachment) to one of a ped's weapons. The ped must already have the weapon, for example from [GIVE_WEAPON_TO_PED](#_0xBF0FD6E56C964FCB).

## Parameters

* **ped**: The ped that owns the weapon.
* **weaponHash**: The weapon to attach the component to.
* **componentHash**: The weapon component to give, for example `GetHashKey("COMPONENT_AT_PI_FLSH")`.

## Examples

```lua
local ped = PlayerPedId()
local weaponHash = GetHashKey("WEAPON_PISTOL")
GiveWeaponToPed(ped, weaponHash, 250, false, false)
GiveWeaponComponentToPed(ped, weaponHash, GetHashKey("COMPONENT_AT_PI_FLSH"))
```

```js
const ped = PlayerPedId();
const weaponHash = GetHashKey("WEAPON_PISTOL");
GiveWeaponToPed(ped, weaponHash, 250, false, false);
GiveWeaponComponentToPed(ped, weaponHash, GetHashKey("COMPONENT_AT_PI_FLSH"));
```

```cs
using static CitizenFX.Core.Native.API;

int ped = PlayerPedId();
uint weaponHash = (uint)GetHashKey("WEAPON_PISTOL");
GiveWeaponToPed(ped, weaponHash, 250, false, false);
GiveWeaponComponentToPed(ped, weaponHash, (uint)GetHashKey("COMPONENT_AT_PI_FLSH"));
```
