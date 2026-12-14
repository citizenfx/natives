---
ns: PED
---

## SET_PED_INTO_VEHICLE

```c
// 0xF75B0D629E1C063D 0x07500C79
void SET_PED_INTO_VEHICLE(Ped ped, Vehicle vehicle, int seatIndex);
```

Instantly places the specified ped into the given seat of the specified vehicle. The ped is warped into the seat without playing an entering animation; use [TASK_ENTER_VEHICLE](#_0xC20E50AA46D09CA8) to play the animation instead.

## Parameters

* **ped**: The ped to place into the vehicle.
* **vehicle**: The vehicle to place the ped into.
* **seatIndex**: See eSeatPosition declared in [`IS_VEHICLE_SEAT_FREE`](#_0x22AC59A870E6A669). -2 for the first available seat.

## Examples

```lua
-- Places the player into the driver seat of `vehicle`.
SetPedIntoVehicle(PlayerPedId(), vehicle, -1)
```

```js
// Places the player into the driver seat of `vehicle`.
SetPedIntoVehicle(PlayerPedId(), vehicle, -1);
```

```cs
// Places the player into the driver seat of `vehicle`.
SetPedIntoVehicle(PlayerPedId(), vehicle, -1);
```
