---
ns: VEHICLE
---

## SET_VEHICLE_HANDBRAKE

```c
// 0x684785568EF26A22 0xBA729A25
void SET_VEHICLE_HANDBRAKE(Vehicle vehicle, BOOL toggle);
```

Applies or releases the handbrake (parking brake) of the specified vehicle, holding it in place while engaged.

Set `toggle` to `true` to engage the handbrake and `false` to release it. This is a simple on/off hold and is separate from [`SET_VEHICLE_BRAKE`](#_0xE4E2FD323574965C), which applies a variable braking force.

## Parameters

* **vehicle**: The vehicle to apply or release the handbrake on.
* **toggle**: `true` to engage the handbrake and hold the vehicle in place, `false` to release it.

## Examples

```lua
local vehicle = GetVehiclePedIsIn(PlayerPedId(), false)

-- Hold the vehicle in place with the handbrake.
SetVehicleHandbrake(vehicle, true)

-- Release the handbrake so the vehicle can drive again.
SetVehicleHandbrake(vehicle, false)
```

```js
const vehicle = GetVehiclePedIsIn(PlayerPedId(), false);

// Hold the vehicle in place with the handbrake.
SetVehicleHandbrake(vehicle, true);

// Release the handbrake so the vehicle can drive again.
SetVehicleHandbrake(vehicle, false);
```

```cs
// ...
int vehicle = GetVehiclePedIsIn(PlayerPedId(), false);

// Hold the vehicle in place with the handbrake.
SetVehicleHandbrake(vehicle, true);

// Release the handbrake so the vehicle can drive again.
SetVehicleHandbrake(vehicle, false);
```
