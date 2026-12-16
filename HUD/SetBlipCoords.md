---
ns: HUD
---

## SET_BLIP_COORDS

```c
// 0xAE2AF67E9D9AF65D 0x680A34D4
void SET_BLIP_COORDS(Blip blip, float posX, float posY, float posZ);
```

Moves an existing blip to the specified world coordinates. Create the blip first with [ADD_BLIP_FOR_COORD](#_0x5A039BB0BCA604B6), then call this whenever it needs to be relocated.

## Parameters

* **blip**: The blip to move.
* **posX**: The X coordinate to place the blip at.
* **posY**: The Y coordinate to place the blip at.
* **posZ**: The Z coordinate to place the blip at.

## Examples

```lua
local blip = AddBlipForCoord(200.0, 200.0, 5.0)
SetBlipCoords(blip, 400.0, 400.0, 10.0)
```

```js
const blip = AddBlipForCoord(200.0, 200.0, 5.0);
SetBlipCoords(blip, 400.0, 400.0, 10.0);
```

```cs
int blip = AddBlipForCoord(200.0f, 200.0f, 5.0f);
SetBlipCoords(blip, 400.0f, 400.0f, 10.0f);
```
