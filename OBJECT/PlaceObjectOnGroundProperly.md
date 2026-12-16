---
ns: OBJECT
---

## PLACE_OBJECT_ON_GROUND_PROPERLY

```c
// 0x58A850EAEE20FAA3 0x8F95A20B
BOOL PLACE_OBJECT_ON_GROUND_PROPERLY(Object object);
```

Places the object on the ground below its current position, aligning it to the terrain or floor underneath it.

## Parameters

* **object**: The object to place on the ground.

## Return value

`true` if the object was successfully placed, otherwise `false`.

## Examples

```lua
local obj = CreateObject(GetHashKey("prop_barrel_02a"), 0.0, 0.0, 50.0, false, false, false)
PlaceObjectOnGroundProperly(obj)
```

```js
const obj = CreateObject(GetHashKey("prop_barrel_02a"), 0.0, 0.0, 50.0, false, false, false);
PlaceObjectOnGroundProperly(obj);
```

```cs
int obj = CreateObject(GetHashKey("prop_barrel_02a"), 0f, 0f, 50f, false, false, false);
PlaceObjectOnGroundProperly(obj);
```
