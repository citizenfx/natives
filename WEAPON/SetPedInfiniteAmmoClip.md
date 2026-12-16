---
ns: WEAPON
---

## SET_PED_INFINITE_AMMO_CLIP

```c
// 0x183DADC6AA953186 0x5A5E3B67
void SET_PED_INFINITE_AMMO_CLIP(Ped ped, BOOL toggle);
```

Sets whether a ped has infinite ammo in their current weapon's clip. When enabled, the loaded clip never depletes and the ped never has to reload. Disable it to restore normal clip consumption.

Unlike [SET_PED_INFINITE_AMMO](#_0x3EDCB0505123623B), which gives infinite reserve ammo for a specific weapon while the ped still reloads, this keeps the loaded clip full for whatever weapon the ped is currently holding.

## Parameters

* **ped**: The ped to modify.
* **toggle**: `true` to give the ped infinite clip ammo, `false` to restore normal ammo consumption.

## Examples

```lua
-- Give the player's ped infinite clip ammo so they never reload
SetPedInfiniteAmmoClip(PlayerPedId(), true)
```

```js
// Give the player's ped infinite clip ammo so they never reload
SetPedInfiniteAmmoClip(PlayerPedId(), true);
```

```cs
// Give the player's ped infinite clip ammo so they never reload
SetPedInfiniteAmmoClip(PlayerPedId(), true);
```
