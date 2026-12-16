---
ns: VEHICLE
---

## GET_VEHICLE_DOOR_LOCK_STATUS

```c
// 0x25BC98A59C2EA962 0x0D72CEF2
int GET_VEHICLE_DOOR_LOCK_STATUS(Vehicle vehicle);
```

Gets the current door lock state of the vehicle.

## Parameters

* **vehicle**: The vehicle to check.

## Return value

Returns the current lock state, one of the eVehicleLockState values documented in [SET_VEHICLE_DOORS_LOCKED](#_0xB664292EAECF7FA6).

## Examples

```lua
local vehicle = GetVehiclePedIsIn(PlayerPedId())
local lockStatus = GetVehicleDoorLockStatus(vehicle)
```

```js
const vehicle = GetVehiclePedIsIn(PlayerPedId());
const lockStatus = GetVehicleDoorLockStatus(vehicle);
```

```cs
int vehicle = GetVehiclePedIsIn(PlayerPedId());
int lockStatus = GetVehicleDoorLockStatus(vehicle);
```
