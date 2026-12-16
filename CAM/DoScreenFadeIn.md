---
ns: CAM
---

## DO_SCREEN_FADE_IN

```c
// 0xD4E8E24955024033 0x66C1BDEE
void DO_SCREEN_FADE_IN(int duration);
```

Fades the screen in from black over the given duration, revealing the scene underneath.

Use [IS_SCREEN_FADED_IN](#_0x5A859503B0C08678) to check whether the fade has finished.

## Parameters

* **duration**: How long the fade takes, in milliseconds. Pass `0` for an instant fade.

## Examples

```lua
DoScreenFadeIn(1000) -- fade in from black over one second
```

```js
DoScreenFadeIn(1000); // fade in from black over one second
```

```cs
DoScreenFadeIn(1000); // fade in from black over one second
```
