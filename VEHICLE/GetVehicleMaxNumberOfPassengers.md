---
ns: VEHICLE
---

## GET_VEHICLE_MAX_NUMBER_OF_PASSENGERS

```c
// 0xA7C4F2C6E744A550 0x0A2FC08C
int GET_VEHICLE_MAX_NUMBER_OF_PASSENGERS(Vehicle vehicle);
```

Gets the maximum number of passengers that can ride in the vehicle, not counting the driver.

## Parameters

* **vehicle**: The vehicle to check.

## Return value

The number of passenger seats in the vehicle, excluding the driver.

## Examples

```lua
local vehicle = GetVehiclePedIsIn(PlayerPedId())
local maxPassengers = GetVehicleMaxNumberOfPassengers(vehicle)
```

```js
const vehicle = GetVehiclePedIsIn(PlayerPedId());
const maxPassengers = GetVehicleMaxNumberOfPassengers(vehicle);
```

```cs
int vehicle = GetVehiclePedIsIn(PlayerPedId());
int maxPassengers = GetVehicleMaxNumberOfPassengers(vehicle);
```
