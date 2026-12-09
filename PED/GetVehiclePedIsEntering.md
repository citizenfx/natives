---
ns: PED
aliases: ["SET_EXCLUSIVE_PHONE_RELATIONSHIPS"]
---

## GET_VEHICLE_PED_IS_ENTERING

```c
// 0xF92691AED837A5FC 0x56E0C163
Vehicle GET_VEHICLE_PED_IS_ENTERING(Ped ped);
```

Returns the vehicle the specified ped is currently in the process of entering. See [GET_VEHICLE_PED_IS_TRYING_TO_ENTER](#_0x814FA8BE5449445D) for the vehicle a ped is trying to reach, and [GET_VEHICLE_PED_IS_IN](#_0x9A9112A0FE9A4713) for the vehicle a ped is already in.

## Parameters

* **ped**: The ped to check.

## Return value

The vehicle the ped is entering, or 0 if the ped is not entering any vehicle.

## Examples

```lua
local ped = PlayerPedId()
local vehicle = GetVehiclePedIsEntering(ped)

if vehicle ~= 0 then
    print('Player is entering vehicle ' .. vehicle)
end
```

```js
const ped = PlayerPedId();
const vehicle = GetVehiclePedIsEntering(ped);

if (vehicle !== 0) {
    console.log(`Player is entering vehicle ${vehicle}`);
}
```

```cs
int ped = PlayerPedId();
int vehicle = GetVehiclePedIsEntering(ped);

if (vehicle != 0)
{
    Debug.WriteLine($"Player is entering vehicle {vehicle}");
}
```
