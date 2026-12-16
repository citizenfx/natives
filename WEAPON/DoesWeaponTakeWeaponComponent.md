---
ns: WEAPON
---

## DOES_WEAPON_TAKE_WEAPON_COMPONENT

```c
// 0x5CEE3DF569CECAB0 0xB1817BAA
BOOL DOES_WEAPON_TAKE_WEAPON_COMPONENT(Hash weaponHash, Hash componentHash);
```

Returns whether the specified weapon accepts the specified component.

Use [GIVE_WEAPON_COMPONENT_TO_PED](#_0xD966D51AA5B28BB9) to attach a component to a ped's weapon, and [HAS_PED_GOT_WEAPON_COMPONENT](#_0xC593212475FAE340) to check whether it is attached.

## Parameters

* **weaponHash**: The hash of the weapon to check.
* **componentHash**: The hash of the component to check for, such as a suppressor, scope or magazine.

## Return value

True if the weapon accepts the component, otherwise false.

## Examples

```lua
local ped = PlayerPedId()
local weaponHash = GetHashKey("WEAPON_PISTOL")
local componentHash = GetHashKey("COMPONENT_AT_PI_SUPP")

if DoesWeaponTakeWeaponComponent(weaponHash, componentHash) then
    GiveWeaponComponentToPed(ped, weaponHash, componentHash)
end
```

```js
const ped = PlayerPedId();
const weaponHash = GetHashKey("WEAPON_PISTOL");
const componentHash = GetHashKey("COMPONENT_AT_PI_SUPP");

if (DoesWeaponTakeWeaponComponent(weaponHash, componentHash)) {
    GiveWeaponComponentToPed(ped, weaponHash, componentHash);
}
```

```cs
int ped = PlayerPedId();
uint weaponHash = (uint)GetHashKey("WEAPON_PISTOL");
uint componentHash = (uint)GetHashKey("COMPONENT_AT_PI_SUPP");

if (DoesWeaponTakeWeaponComponent(weaponHash, componentHash))
{
    GiveWeaponComponentToPed(ped, weaponHash, componentHash);
}
```
