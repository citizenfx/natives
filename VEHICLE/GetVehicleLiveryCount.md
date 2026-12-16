---
ns: VEHICLE
---

## GET_VEHICLE_LIVERY_COUNT

```c
// 0x87B63E25A529D526 0xFB0CA947
int GET_VEHICLE_LIVERY_COUNT(Vehicle vehicle);
```

Returns the number of liveries available for the specified vehicle, or -1 if the vehicle has no liveries. The livery is set with [SET_VEHICLE_LIVERY](#_0x60BF608F1B8CD1B6) and read with [GET_VEHICLE_LIVERY](#_0x2BB9230590DA5E8A).

## Parameters

* **vehicle**: The vehicle to get the livery count from.

## Return value

The number of liveries, or -1 if the vehicle has none.

## Examples

```lua
local vehicle = GetVehiclePedIsIn(PlayerPedId(), false)
local liveryCount = GetVehicleLiveryCount(vehicle)

if liveryCount > 0 then
    print("Liveries: " .. liveryCount)
else
    print("This vehicle has no liveries")
end
```

```js
const vehicle = GetVehiclePedIsIn(PlayerPedId(), false);
const liveryCount = GetVehicleLiveryCount(vehicle);

if (liveryCount > 0) {
    console.log(`Liveries: ${liveryCount}`);
} else {
    console.log("This vehicle has no liveries");
}
```

```cs
int vehicle = GetVehiclePedIsIn(PlayerPedId(), false);
int liveryCount = GetVehicleLiveryCount(vehicle);

if (liveryCount > 0)
{
    Debug.WriteLine($"Liveries: {liveryCount}");
}
else
{
    Debug.WriteLine("This vehicle has no liveries");
}
```
