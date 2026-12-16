---
ns: HUD
aliases: ["0x3F0CF9CB7E589B88"]
---

## _GET_NORTH_RADAR_BLIP

```c
// 0x3F0CF9CB7E589B88
Blip _GET_NORTH_RADAR_BLIP();
```

Returns the handle of the blip that marks north on the radar/minimap. The returned handle can be passed to other blip natives, for example to hide the marker or read its position.

## Return value

The north marker's blip handle.

## Examples

```lua
local northBlip = GetNorthRadarBlip()
SetBlipAlpha(northBlip, 0) -- hide the north marker
```

```js
const northBlip = GetNorthRadarBlip();
SetBlipAlpha(northBlip, 0); // hide the north marker
```

```cs
int northBlip = GetNorthRadarBlip();
SetBlipAlpha(northBlip, 0); // hide the north marker
```
