---
ns: ENTITY
---

## GET_ENTITY_VELOCITY

```c
// 0x4805D2B1D8CF94A9 0xC14C9B6B
Vector3 GET_ENTITY_VELOCITY(Entity entity);
```

Gets the entity's current velocity as a world-space `Vector3`, in meters per second.

## Parameters

* **entity**: The entity to get the velocity from.

## Return value

The entity's velocity vector in meters per second.

## Examples

```lua
local velocity = GetEntityVelocity(PlayerPedId())
print(velocity)
```

```js
const [velocityX, velocityY, velocityZ] = GetEntityVelocity(PlayerPedId());
console.log(velocityX, velocityY, velocityZ);
```

```cs
Vector3 velocity = GetEntityVelocity(PlayerPedId());
Debug.WriteLine(velocity);
```
