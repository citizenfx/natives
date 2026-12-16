---
ns: GRAPHICS
---

## SET_TIMECYCLE_MODIFIER_STRENGTH

```c
// 0x82E7FFCD5B2326B3 0x458F4F45
void SET_TIMECYCLE_MODIFIER_STRENGTH(float strength);
```
Sets the strength of the currently active timecycle modifier. Set a modifier with [SET_TIMECYCLE_MODIFIER](#_0x2C933ABF17A1DF41) first, and call [CLEAR_TIMECYCLE_MODIFIER](#_0x0F07E7745A236711) to remove it.

## Parameters

* **strength**: The modifier strength, typically a value between `0.0` and `1.0`.

## Examples

```lua
SetTimecycleModifier("scanline_cam")
SetTimecycleModifierStrength(0.5)
```

```js
SetTimecycleModifier("scanline_cam");
SetTimecycleModifierStrength(0.5);
```

```cs
SetTimecycleModifier("scanline_cam");
SetTimecycleModifierStrength(0.5f);
```
