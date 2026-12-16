---
ns: ENTITY
---

## SET_ENTITY_INVINCIBLE

```c
// 0x3882114BDE571AD4 0xC1213A21
void SET_ENTITY_INVINCIBLE(Entity entity, BOOL toggle);
```

Sets whether the entity is invincible. When `true`, the entity takes no damage, and peds won't ragdoll from explosions or be stunned by the taser.

## Parameters

* **entity**: The entity to set invincibility for.
* **toggle**: `true` to make the entity invincible, `false` to allow it to take damage again.

## Examples

```lua
SetEntityInvincible(PlayerPedId(), true)
```

```js
SetEntityInvincible(PlayerPedId(), true);
```

```cs
SetEntityInvincible(PlayerPedId(), true);
```
