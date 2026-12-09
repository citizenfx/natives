---
ns: PED
---

## GET_VEHICLE_PED_IS_TRYING_TO_ENTER

```c
// 0x814FA8BE5449445D 0x99968B37
Vehicle GET_VEHICLE_PED_IS_TRYING_TO_ENTER(Ped ped);
```

Returns the vehicle the specified ped is trying to enter, such as while approaching it or jacking its occupant. See [GET_VEHICLE_PED_IS_ENTERING](#_0xF92691AED837A5FC) for the vehicle the ped is actively entering.

## Parameters

* **ped**: The ped to check.

## Return value

The vehicle the ped is trying to enter, or 0 if the ped is not trying to enter any vehicle.

## Examples

```lua
local ped = PlayerPedId()
local vehicle = GetVehiclePedIsTryingToEnter(ped)

if vehicle ~= 0 then
    print('Player is trying to enter vehicle ' .. vehicle)
end
```

```js
const ped = PlayerPedId();
const vehicle = GetVehiclePedIsTryingToEnter(ped);

if (vehicle !== 0) {
    console.log(`Player is trying to enter vehicle ${vehicle}`);
}
```

```cs
int ped = PlayerPedId();
int vehicle = GetVehiclePedIsTryingToEnter(ped);

if (vehicle != 0)
{
    Debug.WriteLine($"Player is trying to enter vehicle {vehicle}");
}
```
