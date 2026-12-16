---
ns: ENTITY
---

## SET_ENTITY_CAN_BE_DAMAGED

```c
// 0x1760FFA8AB074D66 0x60B6E744
void SET_ENTITY_CAN_BE_DAMAGED(Entity entity, BOOL toggle);
```

Sets whether the entity can be damaged. Distinct from [SET_ENTITY_INVINCIBLE](#_0x3882114BDE571AD4), which also prevents ragdolls and taser stuns. Check the state with [GET_ENTITY_CAN_BE_DAMAGED](#_0xD95CC5D2AB15A09F).

## Parameters

* **entity**: The entity to set.
* **toggle**: `true` to allow the entity to be damaged, `false` to prevent it.

## Examples

```lua
SetEntityCanBeDamaged(PlayerPedId(), false)
```

```js
SetEntityCanBeDamaged(PlayerPedId(), false);
```

```cs
SetEntityCanBeDamaged(PlayerPedId(), false);
```
