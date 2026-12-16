---
ns: NETWORK
---

## NET_TO_VEH

```c
// 0x367B936610BA360C 0x7E02FAEA
Vehicle NET_TO_VEH(int netHandle);
```

Converts a network ID into a vehicle handle. Use [VEH_TO_NET](#_0xB4C94523F023419C) to get the network ID of a vehicle, then pass it here to get the vehicle back on this or another client.

## Parameters

* **netHandle**: The network ID to convert, as returned by [VEH_TO_NET](#_0xB4C94523F023419C).

## Return value

The vehicle handle associated with the network ID, or 0 if the ID is invalid.

## Examples

```lua
local vehicle = GetVehiclePedIsIn(PlayerPedId(), false)
local netId = VehToNet(vehicle)
local sameVehicle = NetToVeh(netId)
```

```js
const vehicle = GetVehiclePedIsIn(PlayerPedId(), false);
const netId = VehToNet(vehicle);
const sameVehicle = NetToVeh(netId);
```

```cs
int vehicle = GetVehiclePedIsIn(PlayerPedId(), false);
int netId = VehToNet(vehicle);
int sameVehicle = NetToVeh(netId);
```
