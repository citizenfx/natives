---
ns: VEHICLE
---

## GET_VEHICLE_MOD

```c
// 0x772960298DA26FDB 0xDC520069
int GET_VEHICLE_MOD(Vehicle vehicle, int modType);
```

Gets the index of the mod currently installed on the vehicle for the given mod type. The returned index can be passed to [SET_VEHICLE_MOD](#_0x6AF0636DDEDCB6DD) to restore the same mod.

## Parameters

* **vehicle**: The vehicle to get the mod of.
* **modType**: Refer to eVehicleModType in [`SET_VEHICLE_MOD`](#_0x6AF0636DDEDCB6DD).

## Return value

Returns the current modIndex, or `-1` if the mod is stock.

## Examples

```lua
local vehicle = GetVehiclePedIsIn(PlayerPedId())
local modIndex = GetVehicleMod(vehicle, 0)
```

```js
const vehicle = GetVehiclePedIsIn(PlayerPedId());
const modIndex = GetVehicleMod(vehicle, 0);
```

```cs
int vehicle = GetVehiclePedIsIn(PlayerPedId());
int modIndex = GetVehicleMod(vehicle, 0);
```
