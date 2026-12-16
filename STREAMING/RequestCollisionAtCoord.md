---
ns: STREAMING
---

## REQUEST_COLLISION_AT_COORD

```c
// 0x07503F7948F491A7 0xCD9805E7
cs_type(Any) void REQUEST_COLLISION_AT_COORD(float x, float y, float z);
```
Requests collision to be loaded around the specified world coordinates. This can be used to ensure solid ground, props or navmesh exist at a position before placing or moving entities there.

## Parameters

* **x**: The X world coordinate.
* **y**: The Y world coordinate.
* **z**: The Z world coordinate.

## Examples

```lua
local coords = vector3(500.0, -1500.0, 30.0)
RequestCollisionAtCoord(coords.x, coords.y, coords.z)
```

```js
const coords = [500.0, -1500.0, 30.0];
RequestCollisionAtCoord(coords[0], coords[1], coords[2]);
```

```cs
Vector3 coords = new Vector3(500f, -1500f, 30f);
RequestCollisionAtCoord(coords.X, coords.Y, coords.Z);
```
