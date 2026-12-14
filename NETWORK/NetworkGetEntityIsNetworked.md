---
ns: NETWORK
aliases: ["0xC7827959479DCC78"]
---

## NETWORK_GET_ENTITY_IS_NETWORKED

```c
// 0xC7827959479DCC78 0xD7F934F4
BOOL NETWORK_GET_ENTITY_IS_NETWORKED(Entity entity);
```

Returns whether an entity is registered with the game's network. Networked entities can be shared and controlled across clients, while local-only entities cannot.

## Parameters

* **entity**: The entity to check.

## Return value

True if the entity is networked, false otherwise.

## Examples

```lua
local vehicle = GetVehiclePedIsIn(PlayerPedId(), false)
if NetworkGetEntityIsNetworked(vehicle) then
    print('vehicle is networked')
end
```

```js
const vehicle = GetVehiclePedIsIn(PlayerPedId(), false);
if (NetworkGetEntityIsNetworked(vehicle)) {
  console.log('vehicle is networked');
}
```

```cs
int vehicle = GetVehiclePedIsIn(PlayerPedId(), false);
if (NetworkGetEntityIsNetworked(vehicle))
{
    Debug.WriteLine("vehicle is networked");
}
```
