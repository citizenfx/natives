---
ns: CAM
---

## IS_SCREEN_FADING_IN

```c
// 0x5C544BC6C57AC575 0xC7C82800
BOOL IS_SCREEN_FADING_IN();
```

Returns `true` while the screen is fading in from black after [DO_SCREEN_FADE_IN](#_0xD4E8E24955024033). Once the fade finishes, this returns `false` and [IS_SCREEN_FADED_IN](#_0x5A859503B0C08678) returns `true`.

## Return value

`true` while the screen is fading in, otherwise `false`.

## Examples

```lua
DoScreenFadeIn(1000)
while IsScreenFadingIn() do
    Wait(0)
end
-- the screen is now fully faded in
```

```js
DoScreenFadeIn(1000);
while (IsScreenFadingIn()) {
    await Delay(0);
}
// the screen is now fully faded in
```

```cs
DoScreenFadeIn(1000);
while (IsScreenFadingIn())
{
    await BaseScript.Delay(0);
}
// the screen is now fully faded in
```
