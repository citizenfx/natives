---
ns: NETWORK
---

## NETWORK_HAS_CONTROL_OF_ENTITY

```c
// 0x01BF60A500E28887 0x005FD797
BOOL NETWORK_HAS_CONTROL_OF_ENTITY(Entity entity);
```

Returns whether the local machine currently has network control of the entity. Network control determines which client can move and modify the entity; if you don't have control, request it with [NETWORK_REQUEST_CONTROL_OF_ENTITY](#_0xB69317BF5E782347).

## Parameters

* **entity**: The entity to check.

## Return value

True if the local machine has network control of the entity, false otherwise.

## Examples

```lua
local vehicle = GetVehiclePedIsIn(PlayerPedId(), false)
if NetworkHasControlOfEntity(vehicle) then
    print('have control of the vehicle')
end
```

```js
const vehicle = GetVehiclePedIsIn(PlayerPedId(), false);
if (NetworkHasControlOfEntity(vehicle)) {
  console.log('have control of the vehicle');
}
```

```cs
int vehicle = GetVehiclePedIsIn(PlayerPedId(), false);
if (NetworkHasControlOfEntity(vehicle))
{
    Debug.WriteLine("have control of the vehicle");
}
```
