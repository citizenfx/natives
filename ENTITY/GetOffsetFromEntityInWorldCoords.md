---
ns: ENTITY
---

## GET_OFFSET_FROM_ENTITY_IN_WORLD_COORDS

```c
// 0x1899F328B0E12848 0xABCF043A
Vector3 GET_OFFSET_FROM_ENTITY_IN_WORLD_COORDS(Entity entity, float offsetX, float offsetY, float offsetZ);
```

Returns the world coordinates of a point offset from the entity's position, relative to the entity's current heading. Offset values are relative to the entity: x is right/left, y is forward/backward, and z is up/down.

## Parameters

* **entity**: The entity the offset is relative to.
* **offsetX**: The offset to the right of the entity (negative for left).
* **offsetY**: The offset in front of the entity (negative for behind).
* **offsetZ**: The offset above the entity (negative for below).

## Return value

The world coordinates of the offset point.

## Examples

```lua
local entity = PlayerPedId()
local coords = GetOffsetFromEntityInWorldCoords(entity, 0.0, 5.0, 0.0) -- 5 units in front of the ped
```

```js
const entity = PlayerPedId();
const coords = GetOffsetFromEntityInWorldCoords(entity, 0.0, 5.0, 0.0); // 5 units in front of the ped
```

```cs
int entity = PlayerPedId();
Vector3 coords = GetOffsetFromEntityInWorldCoords(entity, 0f, 5f, 0f); // 5 units in front of the ped
```
