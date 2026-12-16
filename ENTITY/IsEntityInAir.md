---
ns: ENTITY
---

## IS_ENTITY_IN_AIR

```c
// 0x886E37EC497200B6 0xA4157987
BOOL IS_ENTITY_IN_AIR(Entity entity);
```

Returns whether the entity is currently airborne. For peds this is `true` while jumping, falling, or otherwise off the ground; for vehicles it is `true` while the wheels are off the ground. See also [IS_ENTITY_UPSIDEDOWN](#_0x1DBD58820FA61D71) for checking whether the entity has flipped over.

## Parameters

* **entity**: The entity to check.

## Return value

`true` if the entity is in the air, otherwise `false`.

## Examples

```lua
if IsEntityInAir(PlayerPedId()) then
    print("Player is airborne")
end
```

```js
if (IsEntityInAir(PlayerPedId())) {
    console.log("Player is airborne");
}
```

```cs
if (IsEntityInAir(PlayerPedId()))
{
    Debug.WriteLine("Player is airborne");
}
```
