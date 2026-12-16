---
ns: HUD
---

## SET_BLIP_ALPHA

```c
// 0x45FF974EEE1C8734 0xA791FCCD
void SET_BLIP_ALPHA(Blip blip, int alpha);
```

Sets the alpha channel (opacity) of a blip. `0` makes the blip invisible and `255` makes it fully opaque; values in between give partial transparency.

## Parameters

* **blip**: The blip to set the alpha of.
* **alpha**: The opacity to apply, from `0` (invisible) to `255` (fully opaque).

## Examples

```lua
local blip = AddBlipForCoord(200.0, 200.0, 5.0)
SetBlipAlpha(blip, 128)
```

```js
const blip = AddBlipForCoord(200.0, 200.0, 5.0);
SetBlipAlpha(blip, 128);
```

```cs
int blip = AddBlipForCoord(200.0f, 200.0f, 5.0f);
SetBlipAlpha(blip, 128);
```
