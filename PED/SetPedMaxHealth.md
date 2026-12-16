---
ns: PED
---

## SET_PED_MAX_HEALTH

```c
// 0xF5F6378C4F3419D3 0x5533F60B
void SET_PED_MAX_HEALTH(Ped ped, int value);
```

Sets the maximum health of the specified ped. This only changes the cap, it does not change the ped's current health. To also set the current health, call [SET_ENTITY_HEALTH](#_0x6B76DC1F3AE6E6A3) afterwards with the same value. Use [GET_PED_MAX_HEALTH](#_0x4700A416E8324EF3) to read the current maximum.

## Parameters

* **ped**: The ped to set the maximum health for.
* **value**: The new maximum health value. Values above 100 are supported.

## Examples

```lua
SetPedMaxHealth(PlayerPedId(), 200)
SetEntityHealth(PlayerPedId(), 200)
```

```js
SetPedMaxHealth(PlayerPedId(), 200);
SetEntityHealth(PlayerPedId(), 200);
```

```cs
SetPedMaxHealth(PlayerPedId(), 200);
SetEntityHealth(PlayerPedId(), 200);
```
