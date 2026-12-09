---
ns: VEHICLE
---

## REMOVE_VEHICLE_MOD

```c
// 0x92D619E420858204 0x9CC80A43
void REMOVE_VEHICLE_MOD(Vehicle vehicle, int modType);
```

Removes the mod currently installed in the given `modType` slot, reverting it to stock.

## Parameters

* **vehicle**: The vehicle to modify.
* **modType**: Refer to eVehicleModType in [`SET_VEHICLE_MOD`](#_0x6AF0636DDEDCB6DD).

## Examples

```lua
local vehicle = GetPlayersLastVehicle()
local modType = 0 -- spoiler
RemoveVehicleMod(vehicle, modType)
```

```js
const vehicle = GetPlayersLastVehicle();
const modType = 0; // spoiler
RemoveVehicleMod(vehicle, modType);
```

```cs
int vehicle = GetPlayersLastVehicle();
int modType = 0; // spoiler
RemoveVehicleMod(vehicle, modType);
```
