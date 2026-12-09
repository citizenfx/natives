---
ns: VEHICLE
---

## GET_VEHICLE_EXTRA_COLOURS

```c
// 0x3BC4245933A166F7 0x80E4659B
void GET_VEHICLE_EXTRA_COLOURS(Vehicle vehicle, int* pearlescentColor, int* wheelColor);
```

Reads the pearlescent and wheel paint colors of a vehicle into the output parameters. The values are paint color indexes, not RGB values. Apply them to another vehicle with [`SET_VEHICLE_EXTRA_COLOURS`](#_0x2036F561ADD12E33).

## Parameters

* **vehicle**: The vehicle to read the colors from.
* **pearlescentColor**: A pointer that receives the pearlescent paint color index.
* **wheelColor**: A pointer that receives the wheel paint color index.

## Examples

```lua
local vehicle = GetPlayersLastVehicle()
local pearlescentColor, wheelColor = GetVehicleExtraColours(vehicle)
print("Pearlescent color:", pearlescentColor)
print("Wheel color:", wheelColor)
```

```js
const vehicle = GetPlayersLastVehicle();
const [pearlescentColor, wheelColor] = GetVehicleExtraColours(vehicle);
console.log(`Pearlescent color: ${pearlescentColor}`);
console.log(`Wheel color: ${wheelColor}`);
```

```cs
int vehicle = GetPlayersLastVehicle();
GetVehicleExtraColours(vehicle, out int pearlescentColor, out int wheelColor);
Debug.WriteLine($"Pearlescent color: {pearlescentColor}");
Debug.WriteLine($"Wheel color: {wheelColor}");
```
