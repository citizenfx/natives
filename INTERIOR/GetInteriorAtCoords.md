---
ns: INTERIOR
---

## GET_INTERIOR_AT_COORDS

```c
// 0xB0F7F8663821D9C3 0xA17FBF37
int GET_INTERIOR_AT_COORDS(float x, float y, float z);
```

Returns the interior ID at the specified world coordinates. Returns 0 if the coordinates are not inside any interior. Check the result with [IS_VALID_INTERIOR](#_0x26B0E73D7EAAF4D3).

## Parameters

* **x**: The X coordinate.
* **y**: The Y coordinate.
* **z**: The Z coordinate.

## Return value

The interior ID at the coordinates, or 0 if there is no interior.

## Examples

```lua
local coords = GetEntityCoords(PlayerPedId(), false)
local interiorId = GetInteriorAtCoords(coords.x, coords.y, coords.z)

if interiorId ~= 0 then
    print("Inside interior: " .. interiorId)
end
```

```js
const [x, y, z] = GetEntityCoords(PlayerPedId(), false);
const interiorId = GetInteriorAtCoords(x, y, z);

if (interiorId !== 0) {
    console.log(`Inside interior: ${interiorId}`);
}
```

```cs
Vector3 coords = GetEntityCoords(PlayerPedId(), false);
int interiorId = GetInteriorAtCoords(coords.X, coords.Y, coords.Z);

if (interiorId != 0)
{
    Debug.WriteLine($"Inside interior: {interiorId}");
}
```
