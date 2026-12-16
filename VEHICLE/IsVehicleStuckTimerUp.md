---
ns: VEHICLE
---

## IS_VEHICLE_STUCK_TIMER_UP

```c
// 0x679BE1DAF71DA874 0x2FCF58C1
BOOL IS_VEHICLE_STUCK_TIMER_UP(Vehicle vehicle, int p1, int p2);
```

Returns whether the specified vehicle has been stuck in one of the tracked stuck states for at least the given time. `p1` selects the stuck condition: 0 = on roof, 1 = on side, 2 = hung up, 3 = jammed. `p2` is the time in milliseconds the vehicle must have been stuck for. The check is only active on vehicles that have a stuck check enabled, e.g. with [ADD_VEHICLE_STUCK_CHECK_WITH_WARP](#_0x2FA9923062DD396C); the timer can be reset with [RESET_VEHICLE_STUCK_TIMER](#_0xD7591B0065AFAA7A).

## Parameters

* **vehicle**: The vehicle to check.
* **p1**: The stuck condition to check: 0 = on roof, 1 = on side, 2 = hung up, 3 = jammed.
* **p2**: The time in milliseconds the vehicle must have been stuck for the timer to be considered up.

## Return value

`true` if the vehicle has been stuck in the given condition for at least `p2` milliseconds, otherwise `false`.

## Examples

```lua
local vehicle = GetVehiclePedIsIn(PlayerPedId(), false)

if IsVehicleStuckTimerUp(vehicle, 0, 7000) then
    print("The vehicle has been on its roof for 7 seconds")
end
```

```js
const vehicle = GetVehiclePedIsIn(PlayerPedId(), false);

if (IsVehicleStuckTimerUp(vehicle, 0, 7000)) {
    console.log("The vehicle has been on its roof for 7 seconds");
}
```

```cs
int vehicle = GetVehiclePedIsIn(PlayerPedId(), false);

if (IsVehicleStuckTimerUp(vehicle, 0, 7000))
{
    Debug.WriteLine("The vehicle has been on its roof for 7 seconds");
}
```
