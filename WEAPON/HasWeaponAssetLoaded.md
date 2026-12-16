---
ns: WEAPON
---

## HAS_WEAPON_ASSET_LOADED

```c
// 0x36E353271F0E90EE 0x1891D5BB
BOOL HAS_WEAPON_ASSET_LOADED(Hash weaponHash);
```

Returns whether the model and asset for the specified weapon are currently loaded.

Use [REQUEST_WEAPON_ASSET](#_0x5443438F033E29C3) to load a weapon's asset and [REMOVE_WEAPON_ASSET](#_0xAA08EF13F341C8FC) to unload it once it is no longer needed.

## Parameters

* **weaponHash**: The hash of the weapon to check.

## Return value

True if the weapon's asset is loaded, otherwise false.

## Examples

```lua
local weaponHash = GetHashKey("WEAPON_PISTOL")

if not HasWeaponAssetLoaded(weaponHash) then
    RequestWeaponAsset(weaponHash, 31, 0)
end
```

```js
const weaponHash = GetHashKey("WEAPON_PISTOL");

if (!HasWeaponAssetLoaded(weaponHash)) {
    RequestWeaponAsset(weaponHash, 31, 0);
}
```

```cs
uint weaponHash = (uint)GetHashKey("WEAPON_PISTOL");

if (!HasWeaponAssetLoaded(weaponHash))
{
    RequestWeaponAsset(weaponHash, 31, 0);
}
```
