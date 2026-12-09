---
ns: GRAPHICS
---

## CLEAR_TIMECYCLE_MODIFIER

```c
// 0x0F07E7745A236711 0x8D8DF8EE
void CLEAR_TIMECYCLE_MODIFIER();
```

Removes the active timecycle modifier, restoring the default post-processing. This undoes a modifier previously applied with [SET_TIMECYCLE_MODIFIER](#_0x2C933ABF17A1DF41).

## Examples

```lua
SetTimecycleModifier("scanline_cam")
-- Once the effect is no longer needed:
ClearTimecycleModifier()
```

```js
SetTimecycleModifier("scanline_cam");
// Once the effect is no longer needed:
ClearTimecycleModifier();
```

```cs
SetTimecycleModifier("scanline_cam");
// Once the effect is no longer needed:
ClearTimecycleModifier();
```
