---
ns: VEHICLE
---

## SET_VEHICLE_HAS_BEEN_OWNED_BY_PLAYER

```c
// 0x2B5F9D2AF1F1722D 0xB4D3DBFB
void SET_VEHICLE_HAS_BEEN_OWNED_BY_PLAYER(Vehicle vehicle, BOOL owned);
```

Sets whether the specified vehicle is flagged as having been owned by a player. A vehicle with this flag set is treated as the player's own vehicle rather than as stolen.

## Parameters

* **vehicle**: The vehicle to set the flag on.
* **owned**: Whether the vehicle has been owned by a player.

## Examples

```lua
local vehicle = GetVehiclePedIsIn(PlayerPedId(), false)
SetVehicleHasBeenOwnedByPlayer(vehicle, true)
```

```js
const vehicle = GetVehiclePedIsIn(PlayerPedId(), false);
SetVehicleHasBeenOwnedByPlayer(vehicle, true);
```

```cs
Vehicle vehicle = GetVehiclePedIsIn(PlayerPedId(), false);
SetVehicleHasBeenOwnedByPlayer(vehicle, true);
```
