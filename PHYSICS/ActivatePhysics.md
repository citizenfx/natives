---
ns: PHYSICS
---

## ACTIVATE_PHYSICS

```c
// 0x710311ADF0E20730 0x031711B8
void ACTIVATE_PHYSICS(Entity entity);
```

Activates physics simulation for the entity, releasing it so it falls and moves under gravity and collisions. Typically used after spawning an entity frozen or with physics disabled.

## Parameters

* **entity**: The entity to activate physics for.

## Examples

```lua
local object = CreateObject(GetHashKey("prop_bench_01a"), 0.0, 0.0, 50.0, true, true, false)
ActivatePhysics(object)
```

```js
const object = CreateObject(GetHashKey("prop_bench_01a"), 0.0, 0.0, 50.0, true, true, false);
ActivatePhysics(object);
```

```cs
int object = CreateObject((int)GetHashKey("prop_bench_01a"), 0f, 0f, 50f, true, true, false);
ActivatePhysics(object);
```
