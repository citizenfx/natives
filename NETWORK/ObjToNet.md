---
ns: NETWORK
---

## OBJ_TO_NET

```c
// 0x99BFDC94A603E541 0x1E05F29F
int OBJ_TO_NET(Object object);
```

Registers a locally-created object with the network and returns its network ID. Use this after creating an object with [CREATE_OBJECT](#_0x509D5878EB39E842) or [CREATE_OBJECT_NO_OFFSET](#_0x9A294B2138ABB884) so that other players can reference it. Convert the returned ID back to an object handle with [NET_TO_OBJ](#_0xD8515F5FEA14CB3F), or check whether it is valid with [NETWORK_DOES_NETWORK_ID_EXIST](#_0x38CE16C96BD11344).

## Parameters

* **object**: The object handle to register with the network.

## Return value

The network ID of the object.

## Examples

```lua
local obj = CreateObject(GetHashKey("prop_barrel_01a"), 0.0, 0.0, 70.0, false, false, false)
local netId = ObjToNet(obj)
if NetworkDoesNetworkIdExist(netId) then
    print("Object network ID: " .. netId)
end
```

```js
const obj = CreateObject(GetHashKey("prop_barrel_01a"), 0.0, 0.0, 70.0, false, false, false);
const netId = ObjToNet(obj);
if (NetworkDoesNetworkIdExist(netId)) {
    console.log(`Object network ID: ${netId}`);
}
```

```cs
var obj = CreateObject(GetHashKey("prop_barrel_01a"), 0.0f, 0.0f, 70.0f, false, false, false);
int netId = ObjToNet(obj);
if (NetworkDoesNetworkIdExist(netId))
{
    Debug.WriteLine($"Object network ID: {netId}");
}
```
