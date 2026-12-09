---
ns: ENTITY
---

## HAS_COLLISION_LOADED_AROUND_ENTITY

```c
// 0xE9676F61BC0B3321 0x851687F9
BOOL HAS_COLLISION_LOADED_AROUND_ENTITY(Entity entity);
```

Returns whether collision for the area around the entity has streamed in. Useful for waiting until an entity is ready to be interacted with.

## Parameters

* **entity**: The entity to check collision around.

## Return value

`true` if collision around the entity is loaded, otherwise `false`.

## Examples

```lua
local loaded = HasCollisionLoadedAroundEntity(PlayerPedId())
if not loaded then
    print("Collision not loaded")
end
```

```js
const loaded = HasCollisionLoadedAroundEntity(PlayerPedId());
if (!loaded) {
    console.log("Collision not loaded");
}
```

```cs
bool loaded = HasCollisionLoadedAroundEntity(PlayerPedId());
if (!loaded)
{
    Debug.WriteLine("Collision not loaded");
}
```
