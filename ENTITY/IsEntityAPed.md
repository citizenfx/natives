---
ns: ENTITY
---

## IS_ENTITY_A_PED

```c
// 0x524AC5ECEA15343E 0x55D33EAB
BOOL IS_ENTITY_A_PED(Entity entity);
```

Returns whether the entity is a ped. This is a type check commonly used before converting the handle with [GET_PED_INDEX_FROM_ENTITY_INDEX](#_0x04A2A40C73395041); it returns `false` for vehicles, objects and other non-ped entities. See also [IS_ENTITY_A_VEHICLE](#_0x6AC7003FA6E5575E) and [IS_ENTITY_AN_OBJECT](#_0x8D68C8FD0FACA94E).

## Parameters

* **entity**: The entity to check if it's a Ped.

## Return value

`true` if the entity is a ped, otherwise `false`.

## Examples

```lua
local entity = PlayerPedId()

if IsEntityAPed(entity) then
    print("Entity is a ped")
end
```

```js
const entity = PlayerPedId();

if (IsEntityAPed(entity)) {
    console.log("Entity is a ped");
}
```

```cs
int entity = PlayerPedId();

if (IsEntityAPed(entity))
{
    Debug.WriteLine("Entity is a ped");
}
```
