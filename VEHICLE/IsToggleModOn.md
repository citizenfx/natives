---
ns: VEHICLE
---

## IS_TOGGLE_MOD_ON

```c
// 0x84B233A8C8FC8AE7 0xF0E1689F
BOOL IS_TOGGLE_MOD_ON(Vehicle vehicle, int modType);
```

Checks whether a toggle-type vehicle mod is enabled. This applies to mods that are turned on or off, such as turbo and xenon lights, rather than mods selected by index. See [SET_VEHICLE_MOD](#_0x6AF0636DDEDCB6DD).

## Parameters

* **vehicle**: The vehicle to check.
* **modType**: Refer to eVehicleModType in [`SET_VEHICLE_MOD`](#_0x6AF0636DDEDCB6DD). Only toggle-type mod slots (for example 17-22) are meaningful.

## Return value

True if the toggle mod is enabled, false otherwise.

## Examples

```lua
local vehicle = GetVehiclePedIsIn(PlayerPedId())
local hasTurbo = IsToggleModOn(vehicle, 18)
```

```js
const vehicle = GetVehiclePedIsIn(PlayerPedId());
const hasTurbo = IsToggleModOn(vehicle, 18);
```

```cs
int vehicle = GetVehiclePedIsIn(PlayerPedId());
bool hasTurbo = IsToggleModOn(vehicle, 18);
```
