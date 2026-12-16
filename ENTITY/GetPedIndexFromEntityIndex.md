---
ns: ENTITY
---

## GET_PED_INDEX_FROM_ENTITY_INDEX

```c
// 0x04A2A40C73395041 0xC46F74AC
Ped GET_PED_INDEX_FROM_ENTITY_INDEX(Entity entity);
```

Returns the ped index for the specified entity handle. This is a simple cast, so the handle is returned unchanged as a `Ped` value even if the entity is not actually a ped. To convert an entity handle to a vehicle or object instead, use [GET_VEHICLE_INDEX_FROM_ENTITY_INDEX](#_0x4B53F92932ADFAC0) or [GET_OBJECT_INDEX_FROM_ENTITY_INDEX](#_0xD7E3B9735C0F89D6).

## Parameters

* **entity**: The entity handle to convert to a ped index.

## Return value

The ped index, which is the same numeric value as the entity handle.

## Examples

```lua
local aiming, entity = GetEntityPlayerIsFreeAimingAt(PlayerId())

if aiming and entity ~= 0 and IsEntityAPed(entity) then
    local ped = GetPedIndexFromEntityIndex(entity)
    print(ped)
end
```

```js
const [aiming, entity] = GetEntityPlayerIsFreeAimingAt(PlayerId());

if (aiming && entity !== 0 && IsEntityAPed(entity)) {
    const ped = GetPedIndexFromEntityIndex(entity);
    console.log(ped);
}
```

```cs
int entity = 0;
bool aiming = GetEntityPlayerIsFreeAimingAt(PlayerId(), ref entity);

if (aiming && entity != 0 && IsEntityAPed(entity))
{
    int ped = GetPedIndexFromEntityIndex(entity);
    Debug.WriteLine($"{ped}");
}
```
