---
ns: ENTITY
---

## IS_ENTITY_AN_OBJECT

```c
// 0x8D68C8FD0FACA94E 0x3F52E561
BOOL IS_ENTITY_AN_OBJECT(Entity entity);
```

Returns whether the specified entity is an object. Use [IS_ENTITY_A_PED](#_0x524AC5ECEA15343E) or [IS_ENTITY_A_VEHICLE](#_0x6AC7003FA6E5575E) to check for peds or vehicles instead.

## Parameters

* **entity**: The entity to check.

## Return value

`true` if the entity is an object, otherwise `false`.

## Examples

```lua
local entity = GetEntityPlayerIsFreeAimingAt(PlayerId())

if entity ~= 0 and IsEntityAnObject(entity) then
    print("Looking at an object")
end
```

```js
const entity = GetEntityPlayerIsFreeAimingAt(PlayerId());

if (entity !== 0 && IsEntityAnObject(entity)) {
    console.log("Looking at an object");
}
```

```cs
int entity = GetEntityPlayerIsFreeAimingAt(PlayerId());

if (entity != 0 && IsEntityAnObject(entity))
{
    Debug.WriteLine("Looking at an object");
}
```
