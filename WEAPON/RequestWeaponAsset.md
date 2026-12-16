---
ns: WEAPON
---

## REQUEST_WEAPON_ASSET

```c
// 0x5443438F033E29C3 0x65D139A5
void REQUEST_WEAPON_ASSET(Hash weaponHash, int p1, int p2);
```

Requests that the specified weapon asset be loaded so its models and components are available. Wait until [HAS_WEAPON_ASSET_LOADED](#_0x36E353271F0E90EE) returns `true` before using the weapon. Release the asset with [REMOVE_WEAPON_ASSET](#_0xAA08EF13F341C8FC) once it is no longer needed.

## Parameters

* **weaponHash**: The weapon to load, e.g. `joaat("weapon_assaultrifle")`.
* **p1**: Almost always `31`. The game never computes this value and its exact meaning is unclear, so use `31` to match the game.
* **p2**: A bitmask of weapon component categories to load along with the weapon. `0` loads only the weapon itself, while `31` loads all component categories.

## Examples

```lua
local weapon = joaat("weapon_assaultrifle")
RequestWeaponAsset(weapon, 31, 0)
while not HasWeaponAssetLoaded(weapon) do
    Wait(0)
end
```

```js
const weapon = GetHashKey("weapon_assaultrifle");
RequestWeaponAsset(weapon, 31, 0);
while (!HasWeaponAssetLoaded(weapon)) {
    await Delay(0);
}
```

```cs
uint weapon = GetHashKey("weapon_assaultrifle");
RequestWeaponAsset(weapon, 31, 0);
while (!HasWeaponAssetLoaded(weapon))
{
    await BaseScript.Delay(0);
}
```
