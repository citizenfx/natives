---
ns: GRAPHICS
---

## SET_TIMECYCLE_MODIFIER

```c
// 0x2C933ABF17A1DF41 0xA81F3638
void SET_TIMECYCLE_MODIFIER(char* modifierName);
```

Applies a timecycle modifier, which changes the screen's color grading and post-processing. Modifiers are defined in `timecycle_mods_*.xml` files and are referenced by name, for example `"V_FIB_IT3"` or `"scanline_cam"`.

Adjust the strength of the modifier with [SET_TIMECYCLE_MODIFIER_STRENGTH](#_0x82E7FFCD5B2326B3) and remove it with [CLEAR_TIMECYCLE_MODIFIER](#_0x0F07E7745A236711).

## Parameters

* **modifierName**: The name of the timecycle modifier to apply.

## Examples

```lua
SetTimecycleModifier("scanline_cam")
Wait(5000)
ClearTimecycleModifier()
```

```js
SetTimecycleModifier("scanline_cam");
await Delay(5000);
ClearTimecycleModifier();
```

```cs
SetTimecycleModifier("scanline_cam");
await BaseScript.Delay(5000);
ClearTimecycleModifier();
```
