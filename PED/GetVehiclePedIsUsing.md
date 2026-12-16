---
ns: PED
---

## GET_VEHICLE_PED_IS_USING

```c
// 0x6094AD011A2EA87D 0x6DE3AADA
Vehicle GET_VEHICLE_PED_IS_USING(Ped ped);
```

Returns the vehicle the specified ped is currently using. Unlike [GET_VEHICLE_PED_IS_IN](#_0x9A9112A0FE9A4713), this also returns the vehicle while the ped is entering or exiting it, so it is faster but less reliable for checking whether the ped is actually seated inside.

## Parameters

* **ped**: The ped to get the vehicle of.

## Return value

The vehicle the ped is currently using, or 0 if the ped is not interacting with a vehicle.

## Examples

```lua
local vehicle = GetVehiclePedIsUsing(PlayerPedId())
```

```js
const vehicle = GetVehiclePedIsUsing(PlayerPedId());
```

```cs
int vehicle = GetVehiclePedIsUsing(PlayerPedId());
```
