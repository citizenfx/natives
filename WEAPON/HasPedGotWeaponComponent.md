---
ns: WEAPON
---

## HAS_PED_GOT_WEAPON_COMPONENT

```c
// 0xC593212475FAE340 0xDC0FC145
BOOL HAS_PED_GOT_WEAPON_COMPONENT(Ped ped, Hash weaponHash, Hash componentHash);
```

Returns whether the specified ped's weapon has the specified component attached.

Use [DOES_WEAPON_TAKE_WEAPON_COMPONENT](#_0x5CEE3DF569CECAB0) to check whether a weapon accepts a component, [GIVE_WEAPON_COMPONENT_TO_PED](#_0xD966D51AA5B28BB9) to attach one and [REMOVE_WEAPON_COMPONENT_FROM_PED](#_0x1E8BE90C74FB4C09) to remove one.

## Parameters

* **ped**: The ped whose weapon to check.
* **weaponHash**: The hash of the weapon to check.
* **componentHash**: The hash of the component to check for, such as a suppressor, scope or magazine.

## Return value

True if the ped's weapon has the component attached, otherwise false.

## Examples

```lua
local ped = PlayerPedId()
local weaponHash = GetHashKey("WEAPON_PISTOL")
local componentHash = GetHashKey("COMPONENT_AT_PI_SUPP")

if HasPedGotWeaponComponent(ped, weaponHash, componentHash) then
    print("The pistol has a suppressor attached")
end
```

```js
const ped = PlayerPedId();
const weaponHash = GetHashKey("WEAPON_PISTOL");
const componentHash = GetHashKey("COMPONENT_AT_PI_SUPP");

if (HasPedGotWeaponComponent(ped, weaponHash, componentHash)) {
    console.log("The pistol has a suppressor attached");
}
```

```cs
int ped = PlayerPedId();
uint weaponHash = (uint)GetHashKey("WEAPON_PISTOL");
uint componentHash = (uint)GetHashKey("COMPONENT_AT_PI_SUPP");

if (HasPedGotWeaponComponent(ped, weaponHash, componentHash))
{
    Debug.WriteLine("The pistol has a suppressor attached");
}
```
