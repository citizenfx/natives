---
ns: GRAPHICS
aliases: ["_TRANSITION_TO_BLURRED"]
---

## TRIGGER_SCREENBLUR_FADE_IN

```c
// 0xA328A24AAA6B7FDC 0x5604B890
BOOL TRIGGER_SCREENBLUR_FADE_IN(float transitionTime);
```

Fades the screen blur in over the given duration, transitioning the screen from clear to fully blurred.

## Parameters

* **transitionTime**: Time in milliseconds to transition into a fully blurred screen

## Return value

Returns whether the blur fade was triggered.

## Examples

```lua
TriggerScreenblurFadeIn(1000) -- fade from clear to blurred over one second
```

```js
TriggerScreenblurFadeIn(1000); // fade from clear to blurred over one second
```

```cs
TriggerScreenblurFadeIn(1000f); // fade from clear to blurred over one second
```
