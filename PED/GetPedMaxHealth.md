---
ns: PED
---

## GET_PED_MAX_HEALTH

```c
// 0x4700A416E8324EF3 0xA45B6C8D
int GET_PED_MAX_HEALTH(Ped ped);
```

Returns the maximum health of the specified ped. This is the upper limit the ped's health can reach, typically 200 for most peds. It can be changed with [SET_PED_MAX_HEALTH](#_0xF5F6378C4F3419D3).

## Parameters

* **ped**: The ped handle.

## Return value

The ped's maximum health (typically 200).

## Examples

```lua
-- Get and print the player's maximum health.
local maxHealth = GetPedMaxHealth(PlayerPedId())
print("Max health: " .. maxHealth)
```

```js
// Get and print the player's maximum health.
const maxHealth = GetPedMaxHealth(PlayerPedId());
console.log(`Max health: ${maxHealth}`);
```

```cs
// Get and print the player's maximum health.
int maxHealth = GetPedMaxHealth(PlayerPedId());
Debug.WriteLine($"Max health: {maxHealth}");
```
