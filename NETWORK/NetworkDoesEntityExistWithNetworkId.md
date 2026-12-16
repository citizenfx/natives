---
ns: NETWORK
---

## NETWORK_DOES_ENTITY_EXIST_WITH_NETWORK_ID

```c
// 0x18A47D074708FD68 0x1E2E3177
BOOL NETWORK_DOES_ENTITY_EXIST_WITH_NETWORK_ID(int netId);
```

Returns whether an entity currently exists for a network ID. Unlike [NETWORK_DOES_NETWORK_ID_EXIST](#_0x38CE16C96BD11344), which only checks that the ID is registered, this checks that the entity behind the ID is loaded and in scope.

## Parameters

* **netId**: The network ID to check.

## Return value

True if an entity exists for the network ID, false otherwise.

## Examples

```lua
local netId = VehToNet(GetVehiclePedIsIn(PlayerPedId(), false))
if NetworkDoesEntityExistWithNetworkId(netId) then
    print('entity exists for the network id')
end
```

```js
const netId = VehToNet(GetVehiclePedIsIn(PlayerPedId(), false));
if (NetworkDoesEntityExistWithNetworkId(netId)) {
  console.log('entity exists for the network id');
}
```

```cs
int netId = VehToNet(GetVehiclePedIsIn(PlayerPedId(), false));
if (NetworkDoesEntityExistWithNetworkId(netId))
{
    Debug.WriteLine("entity exists for the network id");
}
```
