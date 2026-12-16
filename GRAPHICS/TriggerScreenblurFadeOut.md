---
ns: GRAPHICS
aliases: ["_TRANSITION_FROM_BLURRED"]
---

## TRIGGER_SCREENBLUR_FADE_OUT

```c
// 0xEFACC8AEF94430D5 0x46617502
BOOL TRIGGER_SCREENBLUR_FADE_OUT(float transitionTime);
```

Fades the screen blur out over the given duration, transitioning the screen from blurred to clear.

## Parameters

* **transitionTime**: Time in milliseconds to transition from a fully blurred screen to clear.

## Return value

Returns whether the blur fade was triggered.

## Examples

```lua
TriggerScreenblurFadeIn(0)          -- blur instantly
TriggerScreenblurFadeOut(1000)      -- fade back to clear over one second
```

```js
TriggerScreenblurFadeIn(0);         // blur instantly
TriggerScreenblurFadeOut(1000);     // fade back to clear over one second
```

```cs
TriggerScreenblurFadeIn(0f);        // blur instantly
TriggerScreenblurFadeOut(1000f);    // fade back to clear over one second
```
