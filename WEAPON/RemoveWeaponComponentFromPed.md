---
ns: WEAPON
---

## REMOVE_WEAPON_COMPONENT_FROM_PED

```c
// 0x1E8BE90C74FB4C09 0x412AA00D
void REMOVE_WEAPON_COMPONENT_FROM_PED(Ped ped, Hash weaponHash, Hash componentHash);
```

Removes the specified component from the specified weapon of the specified ped.

Use [HAS_PED_GOT_WEAPON_COMPONENT](#_0xC593212475FAE340) to check whether a component is attached before removing it, and [GIVE_WEAPON_COMPONENT_TO_PED](#_0xD966D51AA5B28BB9) to attach a component.

## Parameters

* **ped**: The ped to remove the component from.
* **weaponHash**: The hash of the weapon to remove the component from.
* **componentHash**: The hash of the component to remove, such as a suppressor, scope or magazine.

## Examples

```lua
local ped = PlayerPedId()
local weaponHash = GetHashKey("WEAPON_PISTOL")
local componentHash = GetHashKey("COMPONENT_AT_PI_SUPP")

if HasPedGotWeaponComponent(ped, weaponHash, componentHash) then
    RemoveWeaponComponentFromPed(ped, weaponHash, componentHash)
end
```

```js
const ped = PlayerPedId();
const weaponHash = GetHashKey("WEAPON_PISTOL");
const componentHash = GetHashKey("COMPONENT_AT_PI_SUPP");

if (HasPedGotWeaponComponent(ped, weaponHash, componentHash)) {
    RemoveWeaponComponentFromPed(ped, weaponHash, componentHash);
}
```

```cs
int ped = PlayerPedId();
uint weaponHash = (uint)GetHashKey("WEAPON_PISTOL");
uint componentHash = (uint)GetHashKey("COMPONENT_AT_PI_SUPP");

if (HasPedGotWeaponComponent(ped, weaponHash, componentHash))
{
    RemoveWeaponComponentFromPed(ped, weaponHash, componentHash);
}
```
