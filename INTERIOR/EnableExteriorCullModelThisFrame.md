---
ns: INTERIOR
aliases: ["0xA97F257D0151A6AB","_HIDE_MAP_OBJECT_THIS_FRAME"]
---

## ENABLE_EXTERIOR_CULL_MODEL_THIS_FRAME

```c
// 0xA97F257D0151A6AB 0x1F375B4C
void ENABLE_EXTERIOR_CULL_MODEL_THIS_FRAME(Hash mapObjectHash);
```

Culls (hides) the specified exterior map object model for the current frame. This hides the exterior of a building while the player is inside the corresponding interior.

## Parameters

* **mapObjectHash**: The hash of the map object model to cull.

## Examples

```lua
EnableExteriorCullModelThisFrame(`bh1_05_build1`)
```

```js
EnableExteriorCullModelThisFrame(GetHashKey("bh1_05_build1"));
```

```cs
EnableExteriorCullModelThisFrame(GetHashKey("bh1_05_build1"));
```
