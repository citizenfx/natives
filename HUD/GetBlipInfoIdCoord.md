---
ns: HUD
---

## GET_BLIP_INFO_ID_COORD

```c
// 0xFA7C7F0AADF25D09 0xB7374A66
Vector3 GET_BLIP_INFO_ID_COORD(Blip blip);
```

Returns the world position of a blip. Accepts a blip handle (for example the one returned by [ADD_BLIP_FOR_COORD](#_0x5A039BB0BCA604B6)) as well as a blip info ID, such as those returned by [GET_FIRST_BLIP_INFO_ID](#_0x1BEDE233E6CD2A1F) and [GET_NEXT_BLIP_INFO_ID](#_0x14F96AA50D6FBEA7).

## Parameters

* **blip**: The blip handle or blip info ID to get the position of.

## Return value

The blip's world position as a `Vector3`.

## Examples

```lua
local blip = AddBlipForCoord(200.0, 200.0, 5.0)
local coords = GetBlipInfoIdCoord(blip)
print(coords)
```

```js
const blip = AddBlipForCoord(200.0, 200.0, 5.0);
const [x, y, z] = GetBlipInfoIdCoord(blip);
console.log(`${x}, ${y}, ${z}`);
```

```cs
int blip = AddBlipForCoord(200.0f, 200.0f, 5.0f);
Vector3 coords = GetBlipInfoIdCoord(blip);
Debug.WriteLine(coords);
```
