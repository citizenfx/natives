---
ns: WEAPON
---

## GET_SELECTED_PED_WEAPON

```c
// 0x0A6DB4965674D243 0xD240123E
Hash GET_SELECTED_PED_WEAPON(Ped ped);
```

Gets the weapon hash of the ped's currently selected weapon.

## Parameters

* **ped**: The ped to get the selected weapon from.

## Return value

The weapon hash of the ped's currently selected weapon.

## Examples

```lua
local selectedWeapon = GetSelectedPedWeapon(PlayerPedId())
```

```js
const selectedWeapon = GetSelectedPedWeapon(PlayerPedId());
```

```cs
uint selectedWeapon = GetSelectedPedWeapon(PlayerPedId());
```
