---
ns: VEHICLE
---

## DOES_EXTRA_EXIST

```c
// 0x1262D55792428154 0x409411CC
BOOL DOES_EXTRA_EXIST(Vehicle vehicle, int extraId);
```

Returns whether the vehicle model has an extra with the given ID. Extras are optional parts defined per vehicle model, such as spoilers, roof racks or bull bars. Check this before enabling or disabling one with [`SET_VEHICLE_EXTRA`](#_0x7EE3A3C5E4A40CC9).

## Parameters

* **vehicle**: The vehicle to check.
* **extraId**: The 1-based ID of the extra to check. Extras are numbered from `1` up to a model-specific maximum.

## Return value

Returns `true` if the vehicle model has an extra with the given ID, otherwise `false`.

## Examples

```lua
local vehicle = GetPlayersLastVehicle()
local extraId = 1

if DoesExtraExist(vehicle, extraId) then
    print("Extra " .. extraId .. " exists")
    SetVehicleExtra(vehicle, extraId, false) -- enable it
end
```

```js
const vehicle = GetPlayersLastVehicle();
const extraId = 1;

if (DoesExtraExist(vehicle, extraId)) {
    console.log(`Extra ${extraId} exists`);
    SetVehicleExtra(vehicle, extraId, false); // enable it
}
```

```cs
int vehicle = GetPlayersLastVehicle();
int extraId = 1;

if (DoesExtraExist(vehicle, extraId))
{
    Debug.WriteLine($"Extra {extraId} exists");
    SetVehicleExtra(vehicle, extraId, false); // enable it
}
```
