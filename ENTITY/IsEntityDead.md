---
ns: ENTITY
---

## IS_ENTITY_DEAD

```c
// 0x5F9532F3B5CC2551 0xB6F7CBAC
BOOL IS_ENTITY_DEAD(Entity entity);
```

Returns whether the entity is dead. For peds this is `true` once the ped has died; for vehicles it is `true` once the vehicle has been destroyed. Returns `false` while the entity is still alive.

```
NativeDB Added Parameter 2: BOOL p1
```

## Parameters

* **entity**: The entity to check.

## Return value

`true` if the entity is dead, otherwise `false`.

## Examples

```lua
if not IsEntityDead(PlayerPedId()) then
    print("Player is alive")
end
```

```js
if (!IsEntityDead(PlayerPedId())) {
    console.log("Player is alive");
}
```

```cs
if (!IsEntityDead(PlayerPedId()))
{
    Debug.WriteLine("Player is alive");
}
```
