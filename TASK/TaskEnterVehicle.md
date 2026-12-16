---
ns: TASK
---

## TASK_ENTER_VEHICLE

```c
// 0xC20E50AA46D09CA8 0xB8689B4E
void TASK_ENTER_VEHICLE(Ped ped, Vehicle vehicle, int timeout, int seatIndex, float speed, int flag, Any p6);
```

Makes a ped enter a seat of a vehicle. The ped approaches the vehicle at the given speed, opens the door, and sits in the target seat. To place a ped in a vehicle instantly, use [SET_PED_INTO_VEHICLE](#_0xF75B0D629E1C063D) or [TASK_WARP_PED_INTO_VEHICLE](#_0x9A7D091411C5F684).

## Parameters

* **ped**: The ped to put in the vehicle.
* **vehicle**: The vehicle to enter.
* **timeout**: How long the task keeps trying to enter the vehicle, in milliseconds. `-1` means no timeout.
* **seatIndex**: The seat to enter. `-1` is the driver seat, `0` is the front passenger seat, `1` is the rear-left seat, and `2` is the rear-right seat. Use `-2` to enter any available passenger seat. See the seat positions declared in [IS_VEHICLE_SEAT_FREE](#_0x22AC59A870E6A669).
* **speed**: The ped's movement speed while approaching and entering the vehicle. `1.0` is walking, `2.0` is running.
* **flag**: A bitfield of entry behavior flags. `1` is normal entry, `8` makes the ped carjack the seat's current occupant, and `16` teleports the ped directly into the vehicle. Other bit combinations are used by the game for scripted entries but have unclear individual meanings.
* **p6**: Unused; always `0`.

## Examples

```lua
-- Have the player's ped enter the driver seat of the vehicle
TaskEnterVehicle(PlayerPedId(), vehicle, -1, -1, 2.0, 1, 0)
```

```js
// Have the player's ped enter the driver seat of the vehicle
TaskEnterVehicle(PlayerPedId(), vehicle, -1, -1, 2.0, 1, 0);
```

```cs
// Have the player's ped enter the driver seat of the vehicle
TaskEnterVehicle(PlayerPedId(), vehicle, -1, -1, 2.0f, 1, 0);
```
