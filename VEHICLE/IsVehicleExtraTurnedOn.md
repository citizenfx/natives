---
ns: VEHICLE
---

## IS_VEHICLE_EXTRA_TURNED_ON

```c
// 0xD2E6822DBFD6C8BD 0x042098B5
BOOL IS_VEHICLE_EXTRA_TURNED_ON(Vehicle vehicle, int extraId);
```

Checks whether a vehicle extra is turned on. Extras are additional visual components such as bullbars, spoilers, and lights; see [SET_VEHICLE_EXTRA](#_0x7EE3A3C5E4A40CC9).

## Parameters

* **vehicle**: The vehicle to check.
* **extraId**: The extra index to check, from 1 to 14 depending on the vehicle. Use [DOES_EXTRA_EXIST](#_0x1262D55792428154) to check whether an extra is available on the vehicle.

## Return value

True if the extra is turned on, false otherwise.

## Examples

```lua
local vehicle = GetVehiclePedIsIn(PlayerPedId())
local isOn = IsVehicleExtraTurnedOn(vehicle, 1)
```

```js
const vehicle = GetVehiclePedIsIn(PlayerPedId());
const isOn = IsVehicleExtraTurnedOn(vehicle, 1);
```

```cs
int vehicle = GetVehiclePedIsIn(PlayerPedId());
bool isOn = IsVehicleExtraTurnedOn(vehicle, 1);
```
