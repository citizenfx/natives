---
ns: VEHICLE
---

## SET_VEHICLE_DOORS_LOCKED_FOR_ALL_PLAYERS

```c
// 0xA2F80B8D040727CC 0x891BA8A4
void SET_VEHICLE_DOORS_LOCKED_FOR_ALL_PLAYERS(Vehicle vehicle, BOOL toggle);
```

Locks or unlocks the doors of the specified vehicle for every player, preventing or allowing entry.

This toggles a separate lock flag rather than changing the vehicle's lock state (see [`SET_VEHICLE_DOORS_LOCKED`](#_0xB664292EAECF7FA6)). It applies to all players regardless of the current lock state, and setting it to `false` does not restore a previously applied lock state.

## Parameters

* **vehicle**: The vehicle to lock or unlock for all players.
* **toggle**: `true` to lock the doors for all players, `false` to unlock them.

## Examples

```lua
local vehicle = GetVehiclePedIsIn(PlayerPedId(), false)

-- Prevent all players from entering the vehicle.
SetVehicleDoorsLockedForAllPlayers(vehicle, true)

-- Allow players to enter the vehicle again.
SetVehicleDoorsLockedForAllPlayers(vehicle, false)
```

```js
const vehicle = GetVehiclePedIsIn(PlayerPedId(), false);

// Prevent all players from entering the vehicle.
SetVehicleDoorsLockedForAllPlayers(vehicle, true);

// Allow players to enter the vehicle again.
SetVehicleDoorsLockedForAllPlayers(vehicle, false);
```

```cs
// ...
int vehicle = GetVehiclePedIsIn(PlayerPedId(), false);

// Prevent all players from entering the vehicle.
SetVehicleDoorsLockedForAllPlayers(vehicle, true);

// Allow players to enter the vehicle again.
SetVehicleDoorsLockedForAllPlayers(vehicle, false);
```
