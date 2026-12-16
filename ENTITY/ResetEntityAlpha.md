---
ns: ENTITY
---

## RESET_ENTITY_ALPHA

```c
// 0x9B1E824FFBB7027A 0x8A30761C
cs_type(Any) void RESET_ENTITY_ALPHA(Entity entity);
```

Resets the entity's alpha back to fully opaque, undoing any transparency applied by [`SET_ENTITY_ALPHA`](#_0x44A0870B7E92D7C0).

## Parameters

* **entity**: The entity whose alpha should be reset.

## Examples

```lua
local entity = PlayerPedId()
ResetEntityAlpha(entity)
```

```js
const entity = PlayerPedId();
ResetEntityAlpha(entity);
```

```cs
int entity = PlayerPedId();
ResetEntityAlpha(entity);
```
