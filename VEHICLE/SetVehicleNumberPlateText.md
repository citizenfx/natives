---
ns: VEHICLE
---

## SET_VEHICLE_NUMBER_PLATE_TEXT

```c
// 0x95A88F0B409CDA47 0x400F9556
void SET_VEHICLE_NUMBER_PLATE_TEXT(Vehicle vehicle, char* plateText);
```

Sets the number plate text shown on the vehicle's plate. The text is limited to 8 characters, and empty strings are ignored.

## Parameters

* **vehicle**: The vehicle to set the plate for
* **plateText**: The text to set the plate to, 8 chars maximum

## Examples

```lua
local playerPed = PlayerPedId()
local vehicle = GetVehiclePedIsIn(playerPed)
SetVehicleNumberPlateText(vehicle, "KING")
```

```js
const playerPed = PlayerPedId();
const vehicle = GetVehiclePedIsIn(playerPed);
SetVehicleNumberPlateText(vehicle, "KING");
```

```cs
int playerPed = PlayerPedId();
int vehicle = GetVehiclePedIsIn(playerPed);
SetVehicleNumberPlateText(vehicle, "KING");
```
