---
ns: CAM
---

## DO_SCREEN_FADE_OUT

```c
// 0x891B5B39AC6302AF 0x89D01805
void DO_SCREEN_FADE_OUT(int duration);
```

Fades the screen out to black over the given duration. The screen is fully black once the fade finishes, so wait for it with [IS_SCREEN_FADED_OUT](#_0xB16FCE9DDC7BA182) before doing work that should happen while the screen is hidden.

## Parameters

* **duration**: How long the fade takes, in milliseconds. Pass `0` for an instant fade.

## Examples

```lua
DoScreenFadeOut(1000) -- fade to black over one second
Wait(1000)            -- wait for the fade to finish
DoScreenFadeIn(1000)  -- fade back in over one second
```

```js
DoScreenFadeOut(1000); // fade to black over one second
setTimeout(() => {
    DoScreenFadeIn(1000); // fade back in over one second
}, 1000);
```

```cs
DoScreenFadeOut(1000); // fade to black over one second
await BaseScript.Delay(1000);
DoScreenFadeIn(1000); // fade back in over one second
```
