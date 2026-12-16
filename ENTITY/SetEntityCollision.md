---
ns: ENTITY
---

## SET_ENTITY_COLLISION

```c
// 0x1A9205C1B9EE827F 0x139FD37D
void SET_ENTITY_COLLISION(Entity entity, BOOL toggle, BOOL keepPhysics);
```

Sets the entity's collision state. Set `toggle` to `false` to disable collision and `true` to enable it.

## Parameters

* **entity**: The entity to change collision for.
* **toggle**: Whether collision should be enabled (`true`) or disabled (`false`).
* **keepPhysics**: Whether the entity should keep its physics active while collision is disabled. Set to `true` so the entity keeps moving instead of freezing in place.

## Examples

```lua
local entity = PlayerPedId()
SetEntityCollision(entity, false, false) -- disable collision
```

```js
const entity = PlayerPedId();
SetEntityCollision(entity, false, false); // disable collision
```

```cs
int entity = PlayerPedId();
SetEntityCollision(entity, false, false); // disable collision
```
