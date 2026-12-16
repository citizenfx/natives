---
ns: ENTITY
---

## IS_ENTITY_UPSIDEDOWN

```c
// 0x1DBD58820FA61D71 0x5ACAA48F
BOOL IS_ENTITY_UPSIDEDOWN(Entity entity);
```

Returns whether the entity is currently upside down, i.e. its up vector points downward. For vehicles this is `true` once the vehicle has rolled onto its roof. Commonly checked together with [IS_VEHICLE_STUCK_TIMER_UP](#_0x679BE1DAF71DA874) to detect a vehicle that has flipped and needs to be righted.

## Parameters

* **entity**: The entity to check.

## Return value

`true` if the entity is upside down, otherwise `false`.

## Examples

```lua
local vehicle = GetVehiclePedIsIn(PlayerPedId(), false)

if vehicle ~= 0 and IsEntityUpsidedown(vehicle) then
    print("Vehicle is upside down")
end
```

```js
const vehicle = GetVehiclePedIsIn(PlayerPedId(), false);

if (vehicle !== 0 && IsEntityUpsidedown(vehicle)) {
    console.log("Vehicle is upside down");
}
```

```cs
int vehicle = GetVehiclePedIsIn(PlayerPedId(), false);

if (vehicle != 0 && IsEntityUpsidedown(vehicle))
{
    Debug.WriteLine("Vehicle is upside down");
}
```
