---
ns: VEHICLE
---

## GET_VEHICLE_COLOURS

```c
// 0xA19435F193E081AC 0x40D82D88
void GET_VEHICLE_COLOURS(Vehicle vehicle, int* colorPrimary, int* colorSecondary);
```

Reads the primary and secondary paint color of a vehicle into the output parameters. The values are indexes into the standard paint palette, not RGB values. Apply them to another vehicle with [`SET_VEHICLE_COLOURS`](#_0x4F1D4BE3A7F24601).

## Parameters

* **vehicle**: The vehicle to read the colors from.
* **colorPrimary**: A pointer that receives the primary paint color index.
* **colorSecondary**: A pointer that receives the secondary paint color index.

## Examples

```lua
local vehicle = GetPlayersLastVehicle()
local colorPrimary, colorSecondary = GetVehicleColours(vehicle)
print("Primary color:", colorPrimary)
print("Secondary color:", colorSecondary)
```

```js
const vehicle = GetPlayersLastVehicle();
const [colorPrimary, colorSecondary] = GetVehicleColours(vehicle);
console.log(`Primary color: ${colorPrimary}`);
console.log(`Secondary color: ${colorSecondary}`);
```

```cs
int vehicle = GetPlayersLastVehicle();
GetVehicleColours(vehicle, out int colorPrimary, out int colorSecondary);
Debug.WriteLine($"Primary color: {colorPrimary}");
Debug.WriteLine($"Secondary color: {colorSecondary}");
```
