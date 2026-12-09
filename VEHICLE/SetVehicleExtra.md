---
ns: VEHICLE
---

## SET_VEHICLE_EXTRA

```c
// 0x7EE3A3C5E4A40CC9 0x642D065C
void SET_VEHICLE_EXTRA(Vehicle vehicle, int extraId, BOOL disable);
```

Enables or disables an extra on a vehicle. Extras are optional parts defined per vehicle model, such as spoilers, roof racks or bull bars; use [`DOES_EXTRA_EXIST`](#_0x1262D55792428154) to check whether an extra ID is valid for the model. The extra ID is 1-based, starting at `1`. To query whether an extra is currently on, see [`IS_VEHICLE_EXTRA_TURNED_ON`](#_0xD2E6822DBFD6C8BD).

## Parameters

* **vehicle**: The vehicle to modify.
* **extraId**: The 1-based ID of the extra to enable or disable.
* **disable**: `true` to disable (hide) the extra, or `false` to enable it.

## Examples

```lua
local vehicle = GetPlayersLastVehicle()
local extraId = 1

if DoesExtraExist(vehicle, extraId) then
    -- Toggle the extra on or off
    SetVehicleExtra(vehicle, extraId, IsVehicleExtraTurnedOn(vehicle, extraId))
end
```

```js
const vehicle = GetPlayersLastVehicle();
const extraId = 1;

if (DoesExtraExist(vehicle, extraId)) {
    // Toggle the extra on or off
    SetVehicleExtra(vehicle, extraId, IsVehicleExtraTurnedOn(vehicle, extraId));
}
```

```cs
int vehicle = GetPlayersLastVehicle();
int extraId = 1;

if (DoesExtraExist(vehicle, extraId))
{
    // Toggle the extra on or off
    SetVehicleExtra(vehicle, extraId, IsVehicleExtraTurnedOn(vehicle, extraId));
}
```
