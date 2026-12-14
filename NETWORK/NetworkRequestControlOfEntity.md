---
ns: NETWORK
---

## NETWORK_REQUEST_CONTROL_OF_ENTITY

```c
// 0xB69317BF5E782347 0xA05FEBD7
BOOL NETWORK_REQUEST_CONTROL_OF_ENTITY(Entity entity);
```

Requests network control of the entity for the local machine. Control is not granted immediately, so keep checking [NETWORK_HAS_CONTROL_OF_ENTITY](#_0x01BF60A500E28887) until it returns true before modifying the entity.

## Parameters

* **entity**: The entity to request control of.

## Return value

True if the request was made, false otherwise.

## Examples

```lua
local vehicle = GetVehiclePedIsIn(PlayerPedId(), false)
if not NetworkHasControlOfEntity(vehicle) then
    NetworkRequestControlOfEntity(vehicle)
end
```

```js
const vehicle = GetVehiclePedIsIn(PlayerPedId(), false);
if (!NetworkHasControlOfEntity(vehicle)) {
  NetworkRequestControlOfEntity(vehicle);
}
```

```cs
int vehicle = GetVehiclePedIsIn(PlayerPedId(), false);
if (!NetworkHasControlOfEntity(vehicle))
{
    NetworkRequestControlOfEntity(vehicle);
}
```
