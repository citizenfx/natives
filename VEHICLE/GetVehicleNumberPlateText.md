---
ns: VEHICLE
---

## GET_VEHICLE_NUMBER_PLATE_TEXT

```c
// 0x7CE1CCB9B293020E 0xE8522D58
char* GET_VEHICLE_NUMBER_PLATE_TEXT(Vehicle vehicle);
```

Returns the text on the vehicle's license plate. Set it with [SET_VEHICLE_NUMBER_PLATE_TEXT](#_0x95A88F0B409CDA47).

## Parameters

* **vehicle**: The vehicle to get the plate text from.

## Return value

The license plate text, up to 8 characters.

## Examples

```lua
local vehicle = GetVehiclePedIsIn(PlayerPedId(), false)
local plate = GetVehicleNumberPlateText(vehicle)
print(plate)
```

```js
const vehicle = GetVehiclePedIsIn(PlayerPedId(), false);
const plate = GetVehicleNumberPlateText(vehicle);
console.log(plate);
```

```cs
Vehicle vehicle = GetVehiclePedIsIn(PlayerPedId(), false);
string plate = GetVehicleNumberPlateText(vehicle);
Debug.WriteLine(plate);
```
