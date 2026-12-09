---
ns: VEHICLE
aliases: ["0xE4E2FD323574965C"]
---

## SET_VEHICLE_BRAKE

```c
// 0xE4E2FD323574965C 0x5A36BC37
void SET_VEHICLE_BRAKE(Vehicle vehicle, BOOL toggle);
```

Applies the brakes of the specified vehicle, slowing it down or holding it in place.

This is separate from the handbrake ([`SET_VEHICLE_HANDBRAKE`](#_0x684785568EF26A22)) and does not affect the brake lights, which are toggled independently with [`SET_VEHICLE_BRAKE_LIGHTS`](#_0x92B35082E0B42F66).

## Parameters

* **vehicle**: The vehicle to apply the brakes to.
* **toggle**: Brake amount, despite the `BOOL` type. `0.0` releases the brakes, `1.0` applies them, and higher values (such as `5.0`) are also used.

## Examples

```lua
local vehicle = GetVehiclePedIsIn(PlayerPedId(), false)

-- Hold the vehicle in place with the brakes.
SetVehicleBrake(vehicle, true)

-- Release the brakes so the vehicle can drive again.
SetVehicleBrake(vehicle, false)
```

```js
const vehicle = GetVehiclePedIsIn(PlayerPedId(), false);

// Hold the vehicle in place with the brakes.
SetVehicleBrake(vehicle, true);

// Release the brakes so the vehicle can drive again.
SetVehicleBrake(vehicle, false);
```

```cs
// ...
int vehicle = GetVehiclePedIsIn(PlayerPedId(), false);

// Hold the vehicle in place with the brakes.
SetVehicleBrake(vehicle, true);

// Release the brakes so the vehicle can drive again.
SetVehicleBrake(vehicle, false);
```
