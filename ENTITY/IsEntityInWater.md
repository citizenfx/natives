---
ns: ENTITY
---

## IS_ENTITY_IN_WATER

```c
// 0xCFB0A0D8EDD145A3 0x4C3C2508
BOOL IS_ENTITY_IN_WATER(Entity entity);
```

Checks whether the entity is currently in water.

## Parameters

* **entity**: The entity to check.

## Return value

`true` if the entity is in water, otherwise `false`.

## Examples

```lua
local entity = PlayerPedId()
local inWater = IsEntityInWater(entity)
```

```js
const entity = PlayerPedId();
const inWater = IsEntityInWater(entity);
```

```cs
int entity = PlayerPedId();
bool inWater = IsEntityInWater(entity);
```
