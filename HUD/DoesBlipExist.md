---
ns: HUD
---

## DOES_BLIP_EXIST

```c
// 0xA6DB27D19ECBB7DA 0xAE92DD96
BOOL DOES_BLIP_EXIST(Blip blip);
```
Returns whether the given blip handle refers to a blip that still exists.

## Parameters

* **blip**: The blip handle to check.

## Return value

`true` if the blip exists, `false` otherwise.

## Examples

```lua
local blip = AddBlipForCoord(200.0, 200.0, 5.0)
local exists = DoesBlipExist(blip)
```

```js
const blip = AddBlipForCoord(200.0, 200.0, 5.0);
const exists = DoesBlipExist(blip);
```

```cs
int blip = AddBlipForCoord(200.0f, 200.0f, 5.0f);
bool exists = DoesBlipExist(blip);
```
