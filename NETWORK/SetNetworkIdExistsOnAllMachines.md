---
ns: NETWORK
---

## SET_NETWORK_ID_EXISTS_ON_ALL_MACHINES

```c
// 0xE05E81A888FA63C8 0x68D486B2
void SET_NETWORK_ID_EXISTS_ON_ALL_MACHINES(int netId, BOOL toggle);
```

Sets whether a network entity exists on all machines in the session rather than only on machines it is relevant to. Commonly used for pickups and mission objects that need to be present everywhere.

## Parameters

* **netId**: The network ID of the entity, as returned by [OBJ_TO_NET](#_0x99BFDC94A603E541).
* **toggle**: Whether the entity should exist on all machines.

## Examples

```lua
local netId = ObjToNet(obj)
SetNetworkIdExistsOnAllMachines(netId, true)
```

```js
const netId = ObjToNet(obj);
SetNetworkIdExistsOnAllMachines(netId, true);
```

```cs
int netId = ObjToNet(obj);
SetNetworkIdExistsOnAllMachines(netId, true);
```
