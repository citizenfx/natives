---
ns: HUD
---

## SET_BLIP_COLOUR

```c
// 0x03D7FB09E75D6B7E 0xBB3C5A41
void SET_BLIP_COLOUR(Blip blip, int color);
```
Sets the colour of the specified blip.

## Parameters

* **blip**: The blip handle to set the color of
* **color**: This can be a hex color code, or a [blip color](https://docs.fivem.net/docs/game-references/blips/#blip-colors).

## Examples

```lua
local coords = GetEntityCoords(PlayerPedId())
local blip = AddBlipForCoord(coords.x, coords.y, coords.z)

SetBlipColour(blip, 1) -- Sets the color to red (see list above)

-- You can also use a hex like so:
SetBlipColour(blip, 0x3A7F3AFF) -- Our custom green
```

```js
const [x, y, z] = GetEntityCoords(PlayerPedId(), false);
const blip = AddBlipForCoord(x, y, z);

SetBlipColour(blip, 1); // Sets the color to red (see list above)

// You can also use a hex like so:
SetBlipColour(blip, 0x3A7F3AFF); // Our custom green
```

```cs
Vector3 coords = GetEntityCoords(PlayerPedId(), false);
int blip = AddBlipForCoord(coords.X, coords.Y, coords.Z);

SetBlipColour(blip, 1); // Sets the color to red (see list above)

// You can also use a hex like so:
SetBlipColour(blip, 0x3A7F3AFF); // Our custom green
```
