---
ns: NETWORK
---

## NETWORK_DOES_NETWORK_ID_EXIST

```c
// 0x38CE16C96BD11344 0xB8D2C99E
BOOL NETWORK_DOES_NETWORK_ID_EXIST(int netId);
```

Returns whether a network ID is currently registered. This only checks the ID itself, not whether the entity behind it is loaded; use [NETWORK_DOES_ENTITY_EXIST_WITH_NETWORK_ID](#_0x18A47D074708FD68) for that.

## Parameters

* **netId**: The network ID to check.

## Return value

True if the network ID is registered, false otherwise.

## Examples

```lua
local netId = VehToNet(GetVehiclePedIsIn(PlayerPedId(), false))
if NetworkDoesNetworkIdExist(netId) then
    print('network id exists')
end
```

```js
const netId = VehToNet(GetVehiclePedIsIn(PlayerPedId(), false));
if (NetworkDoesNetworkIdExist(netId)) {
  console.log('network id exists');
}
```

```cs
int netId = VehToNet(GetVehiclePedIsIn(PlayerPedId(), false));
if (NetworkDoesNetworkIdExist(netId))
{
    Debug.WriteLine("network id exists");
}
```
