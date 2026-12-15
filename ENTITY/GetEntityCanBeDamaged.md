---
ns: ENTITY
aliases: ["0xD95CC5D2AB15A09F"]
---

## GET_ENTITY_CAN_BE_DAMAGED

```c
// 0xD95CC5D2AB15A09F 0xE4938B5D
BOOL GET_ENTITY_CAN_BE_DAMAGED(Entity entity);
```

Returns whether the specified entity can currently be damaged. This reflects the flag controlled by [SET_ENTITY_CAN_BE_DAMAGED](#_0x1760FFA8AB074D66); an entity made invincible with [SET_ENTITY_INVINCIBLE](#_0x3882114BDE571AD4) also reports `false`.

## Parameters

* **entity**: The entity to check.

## Return value

`true` if the entity can currently be damaged, otherwise `false`.

## Examples

```lua
local ped = PlayerPedId()

if GetEntityCanBeDamaged(ped) then
    print("The ped can be damaged")
else
    print("The ped cannot be damaged")
end
```

```js
const ped = PlayerPedId();

if (GetEntityCanBeDamaged(ped)) {
    console.log("The ped can be damaged");
} else {
    console.log("The ped cannot be damaged");
}
```

```cs
int ped = PlayerPedId();

if (GetEntityCanBeDamaged(ped))
{
    Debug.WriteLine("The ped can be damaged");
}
else
{
    Debug.WriteLine("The ped cannot be damaged");
}
```
