---
ns: VEHICLE
---

## GET_VEHICLE_BODY_HEALTH

```c
// 0xF271147EB7B40F12 0x2B2FCC28
float GET_VEHICLE_BODY_HEALTH(Vehicle vehicle);
```

Gets the current body health of the specified vehicle.

Body health is the vehicle's structural integrity, on a scale from `0.0` (fully destroyed) to `1000.0` (fully repaired). It is separate from engine health, and a vehicle does not necessarily explode or become undrivable when its body health reaches `0.0`. Use [`SET_VEHICLE_BODY_HEALTH`](#_0xB77D05AC8C78AADB) to repair or damage a vehicle.

## Parameters

* **vehicle**: The vehicle to get the body health of.

## Return value

The vehicle's body health as a float, ranging from `0.0` (destroyed) to `1000.0` (fully repaired).

## Examples

```lua
local vehicle = GetVehiclePedIsIn(PlayerPedId(), false)
local bodyHealth = GetVehicleBodyHealth(vehicle)

-- Repair the vehicle if its body is badly damaged.
if bodyHealth < 500.0 then
    SetVehicleBodyHealth(vehicle, 1000.0)
end
```

```js
const vehicle = GetVehiclePedIsIn(PlayerPedId(), false);
const bodyHealth = GetVehicleBodyHealth(vehicle);

// Repair the vehicle if its body is badly damaged.
if (bodyHealth < 500.0) {
    SetVehicleBodyHealth(vehicle, 1000.0);
}
```

```cs
// ...
int vehicle = GetVehiclePedIsIn(PlayerPedId(), false);
float bodyHealth = GetVehicleBodyHealth(vehicle);

// Repair the vehicle if its body is badly damaged.
if (bodyHealth < 500.0f)
{
    SetVehicleBodyHealth(vehicle, 1000.0f);
}
```
