---
ns: WEAPON
---

## SET_PED_INFINITE_AMMO

```c
// 0x3EDCB0505123623B 0x9CB8D278
void SET_PED_INFINITE_AMMO(Ped ped, BOOL toggle, Hash weaponHash);
```

Sets whether the ped has infinite ammo for a weapon. While enabled, firing the weapon never depletes the ped's ammo reserve; the magazine still empties as normal, see [SET_PED_INFINITE_AMMO_CLIP](#_0x183DADC6AA953186) to remove the need to reload. The weapon must first be given to the ped, for example with [GIVE_WEAPON_TO_PED](#_0xBF0FD6E56C964FCB).

Pass `0` as `weaponHash` to toggle infinite ammo for every weapon the ped is carrying at once.

## Parameters

* **ped**: The ped to apply the setting to.
* **toggle**: `true` to enable infinite ammo, `false` to disable it.
* **weaponHash**: The weapon to toggle, or `0` for all of the ped's weapons. Use `GetHashKey`/`joaat` to obtain the hash.

## Examples

```lua
local ped = PlayerPedId()

GiveWeaponToPed(ped, GetHashKey("WEAPON_PISTOL"), 250, false, true)
SetPedInfiniteAmmo(ped, true, GetHashKey("WEAPON_PISTOL")) -- pistol ammo never runs out
```

```js
const ped = PlayerPedId();

GiveWeaponToPed(ped, GetHashKey("WEAPON_PISTOL"), 250, false, true);
SetPedInfiniteAmmo(ped, true, GetHashKey("WEAPON_PISTOL")); // pistol ammo never runs out
```

```cs
int ped = PlayerPedId();

GiveWeaponToPed(ped, GetHashKey("WEAPON_PISTOL"), 250, false, true);
SetPedInfiniteAmmo(ped, true, GetHashKey("WEAPON_PISTOL")); // pistol ammo never runs out
```
