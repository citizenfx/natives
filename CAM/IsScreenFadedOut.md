---
ns: CAM
---

## IS_SCREEN_FADED_OUT

```c
// 0xB16FCE9DDC7BA182 0x9CAA05FA
BOOL IS_SCREEN_FADED_OUT();
```

Returns whether the screen is fully faded out to black. This only returns `true` once the fade has completed; it returns `false` while a fade is still in progress. Use [IS_SCREEN_FADING_OUT](#_0x797AC7CB535BA28F) or [IS_SCREEN_FADING_IN](#_0x5C544BC6C57AC575) to detect an ongoing fade.

## Return value

`true` when the screen is fully faded out, otherwise `false`.

## Examples

```lua
DoScreenFadeOut(1000)
while not IsScreenFadedOut() do
    Citizen.Wait(0)
end
```

```js
DoScreenFadeOut(1000);
while (!IsScreenFadedOut()) {
    await Delay(0);
}
```

```cs
DoScreenFadeOut(1000);
while (!IsScreenFadedOut())
{
    await Delay(0);
}
```
