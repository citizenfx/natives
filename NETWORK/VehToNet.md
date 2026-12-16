---
ns: NETWORK
---

## VEH_TO_NET

```c
// 0xB4C94523F023419C 0xF17634EB
int VEH_TO_NET(Vehicle vehicle);
```

Registers a locally-created vehicle with the network and returns its network ID. Use this after creating a vehicle with [CREATE_VEHICLE](#_0xAF35D0D2583051B0) so that other players can reference it. Convert the returned ID back to a vehicle handle with [NET_TO_VEH](#_0x367B936610BA360C), or check whether it is valid with [NETWORK_DOES_NETWORK_ID_EXIST](#_0x38CE16C96BD11344).

## Parameters

* **vehicle**: The vehicle handle to register with the network.

## Return value

The network ID of the vehicle.

## Examples

```lua
local vehicle = CreateVehicle(GetHashKey("adder"), 0.0, 0.0, 70.0, 0.0, false, false)
local netId = VehToNet(vehicle)
if NetworkDoesNetworkIdExist(netId) then
    print("Vehicle network ID: " .. netId)
end
```

```js
const vehicle = CreateVehicle(GetHashKey("adder"), 0.0, 0.0, 70.0, 0.0, false, false);
const netId = VehToNet(vehicle);
if (NetworkDoesNetworkIdExist(netId)) {
    console.log(`Vehicle network ID: ${netId}`);
}
```

```cs
Vehicle vehicle = CreateVehicle(GetHashKey("adder"), 0.0f, 0.0f, 70.0f, 0.0f, false, false);
int netId = VehToNet(vehicle);
if (NetworkDoesNetworkIdExist(netId))
{
    Debug.WriteLine($"Vehicle network ID: {netId}");
}
```
