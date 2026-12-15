---
ns: CAM
---

## IS_SCREEN_FADING_OUT

```c
// 0x797AC7CB535BA28F 0x79275A57
BOOL IS_SCREEN_FADING_OUT();
```

Returns `true` while the screen is fading out to black after [DO_SCREEN_FADE_OUT](#_0x891B5B39AC6302AF). Once the fade finishes, this returns `false` and [IS_SCREEN_FADED_OUT](#_0xB16FCE9DDC7BA182) returns `true`.

## Return value

`true` while the screen is fading out, otherwise `false`.

## Examples

```lua
DoScreenFadeOut(1000)
while IsScreenFadingOut() do
    Wait(0)
end
-- the screen is now fully faded out
```

```js
DoScreenFadeOut(1000);
while (IsScreenFadingOut()) {
    await Delay(0);
}
// the screen is now fully faded out
```

```cs
DoScreenFadeOut(1000);
while (IsScreenFadingOut())
{
    await BaseScript.Delay(0);
}
// the screen is now fully faded out
```
