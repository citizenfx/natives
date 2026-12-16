---
ns: VEHICLE
---

## GET_VEHICLE_CLASS

```c
// 0x29439776AAA00A62 0xC025338E
int GET_VEHICLE_CLASS(Vehicle vehicle);
```

Returns the class index of the specified vehicle, identifying its broad category:

- 0: Compacts
- 1: Sedans
- 2: SUVs
- 3: Coupes
- 4: Muscle
- 5: Sports Classics
- 6: Sports
- 7: Super
- 8: Motorcycles
- 9: Off-road
- 10: Industrial
- 11: Utility
- 12: Vans
- 13: Cycles
- 14: Boats
- 15: Helicopters
- 16: Planes
- 17: Service
- 18: Emergency
- 19: Military
- 20: Commercial
- 21: Trains
- 22: Open Wheel

To get the localized display name for a class, format the index as a label key such as `VEH_CLASS_8` and look it up with [GET_FILENAME_FOR_AUDIO_CONVERSATION](#_0x7B5280EBA9840C72).

## Parameters

* **vehicle**: The vehicle handle to get the class of.

## Return value

The class index of the vehicle.

## Examples

```lua
local vehicle = GetVehiclePedIsIn(PlayerPedId(), false)
local vehicleClass = GetVehicleClass(vehicle)
print(vehicleClass)
```

```js
const vehicle = GetVehiclePedIsIn(PlayerPedId(), false);
const vehicleClass = GetVehicleClass(vehicle);
console.log(vehicleClass);
```

```cs
Vehicle vehicle = GetVehiclePedIsIn(PlayerPedId(), false);
int vehicleClass = GetVehicleClass(vehicle);
Debug.WriteLine(vehicleClass);
```
