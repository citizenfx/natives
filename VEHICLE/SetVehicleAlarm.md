---
ns: VEHICLE
---

## SET_VEHICLE_ALARM

```c
// 0xCDE5E70C1DDB954C 0x24877D84
void SET_VEHICLE_ALARM(Vehicle vehicle, BOOL state);
```

Arms or disarms the alarm of the specified vehicle.

When armed, the vehicle's alarm sounds if triggered, for example by someone breaking into it. Pass `true` to arm the alarm and `false` to disarm it. To sound the alarm immediately, use [`START_VEHICLE_ALARM`](#_0xB8FF7AB45305C345); check whether it is currently armed with [`IS_VEHICLE_ALARM_ACTIVATED`](#_0x4319E335B71FFF34).

## Parameters

* **vehicle**: The vehicle to arm or disarm the alarm on.
* **state**: `true` to arm the alarm, `false` to disarm it.

## Examples

```lua
local vehicle = GetVehiclePedIsIn(PlayerPedId(), false)

-- Arm the vehicle's alarm.
SetVehicleAlarm(vehicle, true)

-- Trigger the alarm immediately.
StartVehicleAlarm(vehicle)
```

```js
const vehicle = GetVehiclePedIsIn(PlayerPedId(), false);

// Arm the vehicle's alarm.
SetVehicleAlarm(vehicle, true);

// Trigger the alarm immediately.
StartVehicleAlarm(vehicle);
```

```cs
// ...
int vehicle = GetVehiclePedIsIn(PlayerPedId(), false);

// Arm the vehicle's alarm.
SetVehicleAlarm(vehicle, true);

// Trigger the alarm immediately.
StartVehicleAlarm(vehicle);
```
