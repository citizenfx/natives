---
ns: ENTITY
---

## DETACH_ENTITY

```c
// 0x961AC54BF0613F5D 0xC8EFCB41
void DETACH_ENTITY(Entity entity, BOOL dynamic, BOOL collision);
```

Detaches the entity from whatever it is currently attached to.

## Parameters

* **entity**: The entity to detach.
* **dynamic**: Set to `true` to keep the entity's velocity after detaching.
* **collision**: Controls collision between the entity and the entity it was attached to. Set to `false` to disable collision between them.

## Examples

```lua
local entity = PlayerPedId()
DetachEntity(entity, true, false)
```

```js
const entity = PlayerPedId();
DetachEntity(entity, true, false);
```

```cs
int entity = PlayerPedId();
DetachEntity(entity, true, false);
```
