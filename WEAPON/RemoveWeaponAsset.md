---
ns: WEAPON
---

## REMOVE_WEAPON_ASSET

```c
// 0xAA08EF13F341C8FC 0x2C0DFE3C
void REMOVE_WEAPON_ASSET(Hash weaponHash);
```

Releases a weapon asset previously requested with [REQUEST_WEAPON_ASSET](#_0x5443438F033E29C3), telling the game the script no longer needs it. This is the weapon equivalent of [SET_MODEL_AS_NO_LONGER_NEEDED](#_0xE532F5D78798DAAB).

## Parameters

* **weaponHash**: The weapon asset to release.

## Examples

```lua
RemoveWeaponAsset(joaat("weapon_assaultrifle"))
```

```js
RemoveWeaponAsset(GetHashKey("weapon_assaultrifle"));
```

```cs
RemoveWeaponAsset(GetHashKey("weapon_assaultrifle"));
```
