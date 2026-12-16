---
ns: OBJECT
---

## GET_CLOSEST_OBJECT_OF_TYPE

```c
// 0xE143FA2249364369 0x45619B33
Object GET_CLOSEST_OBJECT_OF_TYPE(float x, float y, float z, float radius, Hash modelHash, BOOL isMission, BOOL p6, BOOL p7);
```

Returns the closest object of the given model type within the given radius of the given coordinates.

## Parameters

* **x**: The X coordinate of the center of the search area.
* **y**: The Y coordinate of the center of the search area.
* **z**: The Z coordinate of the center of the search area.
* **radius**: The search radius around the center.
* **modelHash**: The model hash of the object type to search for.
* **isMission**: When `true`, mission objects are excluded from the search.
* **p6**: Unused in the game scripts, always passed as `false`.
* **p7**: Purpose unknown, the game scripts pass either `true` or `false`.

## Return value

The closest object handle, or `0` if none was found.

## Examples

```lua
local obj = GetClosestObjectOfType(1000.0, 1000.0, 10.0, 50.0, GetHashKey("prop_barrel_02a"), false, false, false)
```

```js
const obj = GetClosestObjectOfType(1000.0, 1000.0, 10.0, 50.0, GetHashKey("prop_barrel_02a"), false, false, false);
```

```cs
int obj = GetClosestObjectOfType(1000f, 1000f, 10f, 50f, GetHashKey("prop_barrel_02a"), false, false, false);
```
