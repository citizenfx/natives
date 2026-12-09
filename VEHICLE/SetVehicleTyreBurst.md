---
ns: VEHICLE
---

## SET_VEHICLE_TYRE_BURST

```c
// 0xEC6A202EE4960385 0x89D28068
void SET_VEHICLE_TYRE_BURST(Vehicle vehicle, int index, BOOL onRim, float p3);
```

Bursts a tyre on the specified vehicle.

`index` selects the wheel to burst; to burst every tyre, call this once per wheel. `onRim` controls whether the tyre is blown out down to the rim (`true`) or only deflated while still on the rim (`false`). `p3` is the damage applied when bursting, where `1000.0` fully bursts the tyre and lower values such as `1.0` produce a softer deflation. Use [`IS_VEHICLE_TYRE_BURST`](#_0xBA291848A0815CA9) to check a tyre's burst state.

## Parameters

* **vehicle**: The vehicle whose tyre to burst.
* **index**: The wheel index: `0` = front-left, `1` = front-right, `2` = left middle, `3` = right middle, `4` = rear-left, `5` = rear-right, `6` = bike front, `7` = bike rear.
* **onRim**: `true` bursts the tyre completely down to the rim (a full blowout), while `false` only deflates it and leaves it on the rim.
* **p3**: The amount of damage applied. `1000.0` fully bursts the tyre, `1.0` produces a soft deflation, and `0.0` has no effect.

## Examples

```lua
local vehicle = GetVehiclePedIsIn(PlayerPedId(), false)

-- Burst the rear-left tyre completely down to the rim.
SetVehicleTyreBurst(vehicle, 4, true, 1000.0)

-- Burst every tyre.
for wheel = 0, 7 do
    SetVehicleTyreBurst(vehicle, wheel, true, 1000.0)
end
```

```js
const vehicle = GetVehiclePedIsIn(PlayerPedId(), false);

// Burst the rear-left tyre completely down to the rim.
SetVehicleTyreBurst(vehicle, 4, true, 1000.0);

// Burst every tyre.
for (let wheel = 0; wheel <= 7; wheel++) {
    SetVehicleTyreBurst(vehicle, wheel, true, 1000.0);
}
```

```cs
// ...
int vehicle = GetVehiclePedIsIn(PlayerPedId(), false);

// Burst the rear-left tyre completely down to the rim.
SetVehicleTyreBurst(vehicle, 4, true, 1000.0f);

// Burst every tyre.
for (int wheel = 0; wheel <= 7; wheel++)
{
    SetVehicleTyreBurst(vehicle, wheel, true, 1000.0f);
}
```
