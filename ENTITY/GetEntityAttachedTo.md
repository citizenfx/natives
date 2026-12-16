---
ns: ENTITY
---

## GET_ENTITY_ATTACHED_TO

```c
// 0x48C2BED9180FE123 0xFE1589F9
Entity GET_ENTITY_ATTACHED_TO(Entity entity);
```

Gets the entity that the specified entity is currently attached to.

## Parameters

* **entity**: The entity to get the attachment parent of.

## Return value

The entity that `entity` is attached to, or `0` if it is not attached to anything.

## Examples

```lua
local entity = PlayerPedId()
local attachedTo = GetEntityAttachedTo(entity)
```

```js
const entity = PlayerPedId();
const attachedTo = GetEntityAttachedTo(entity);
```

```cs
int entity = PlayerPedId();
int attachedTo = GetEntityAttachedTo(entity);
```
