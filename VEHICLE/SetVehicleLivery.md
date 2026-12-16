---
ns: VEHICLE
---

## SET_VEHICLE_LIVERY

```c
// 0x60BF608F1B8CD1B6 0x7AD87059
void SET_VEHICLE_LIVERY(Vehicle vehicle, int livery);
```

Sets the vehicle's livery. Valid livery indices range from 0 to one less than the value returned by [GET_VEHICLE_LIVERY_COUNT](#_0x87B63E25A529D526). Pass -1 to clear the livery and use the default paint.

## Parameters

* **vehicle**: The vehicle to set the livery on.
* **livery**: The livery index to apply, from 0 to [GET_VEHICLE_LIVERY_COUNT](#_0x87B63E25A529D526) - 1. Set to -1 to clear the livery.

## Examples

```lua
local vehicle = GetVehiclePedIsIn(PlayerPedId())
SetVehicleLivery(vehicle, 2)
```

```js
const vehicle = GetVehiclePedIsIn(PlayerPedId());
SetVehicleLivery(vehicle, 2);
```

```cs
int vehicle = GetVehiclePedIsIn(PlayerPedId());
SetVehicleLivery(vehicle, 2);
```
