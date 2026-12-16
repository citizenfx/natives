---
ns: ENTITY
aliases: ["0x9EBC85ED0FFFE51C","_SET_ENTITY_COLLISION_2"]
---

## SET_ENTITY_COMPLETELY_DISABLE_COLLISION

```c
// 0x9EBC85ED0FFFE51C 0xBD0D4831
void SET_ENTITY_COMPLETELY_DISABLE_COLLISION(Entity entity, BOOL toggle, BOOL keepPhysics);
```

Disables or re-enables the entity's collision completely. Set `toggle` to `false` to disable collision and `true` to re-enable it.

## Parameters

* **entity**: The entity to change collision for.
* **toggle**: Whether collision should be enabled (`true`) or disabled (`false`).
* **keepPhysics**: Whether the entity should keep its physics active while collision is disabled. Set to `true` so the entity keeps moving instead of freezing in place.

## Examples

```lua
local entity = PlayerPedId()
SetEntityCompletelyDisableCollision(entity, false, false) -- disable collision
```

```js
const entity = PlayerPedId();
SetEntityCompletelyDisableCollision(entity, false, false); // disable collision
```

```cs
int entity = PlayerPedId();
SetEntityCompletelyDisableCollision(entity, false, false); // disable collision
```
