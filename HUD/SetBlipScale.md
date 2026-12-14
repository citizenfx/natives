---
ns: HUD
---

## SET_BLIP_SCALE

```c
// 0xD38744167B2FA257 0x1E6EC434
void SET_BLIP_SCALE(Blip blip, float scale);
```
Sets the size of the blip. A scale of `1.0` is the default size.

## Parameters

* **blip**: The blip handle.
* **scale**: The scale to set, where `1.0` is the default size.

## Examples

```lua
local blip = AddBlipForCoord(200.0, 200.0, 5.0)

SetBlipScale(blip, 1.5)
```

```js
const blip = AddBlipForCoord(200.0, 200.0, 5.0);

SetBlipScale(blip, 1.5);
```

```cs
int blip = AddBlipForCoord(200.0f, 200.0f, 5.0f);

SetBlipScale(blip, 1.5f);
```
