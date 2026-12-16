---
ns: ENTITY
---

## IS_ENTITY_A_VEHICLE

```c
// 0x6AC7003FA6E5575E 0xBE800B01
BOOL IS_ENTITY_A_VEHICLE(Entity entity);
```

Checks whether the entity is a vehicle.

## Parameters

* **entity**: The entity to check.

## Return value

`true` if the entity is a vehicle, otherwise `false`.

## Examples

```lua
local entity = PlayerPedId()
local isVehicle = IsEntityAVehicle(entity)
```

```js
const entity = PlayerPedId();
const isVehicle = IsEntityAVehicle(entity);
```

```cs
int entity = PlayerPedId();
bool isVehicle = IsEntityAVehicle(entity);
```
