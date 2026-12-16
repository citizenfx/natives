---
ns: HUD
---

## SET_TEXT_SCALE

```c
// 0x07C837F9A01C34C9 0xB6E15B23
void SET_TEXT_SCALE(float scale, float size);
```

Sets the scale of the text drawn by the next [END_TEXT_COMMAND_DISPLAY_TEXT](#_0xCD015E5BB0D96A57) call. `size` sets the text size, in the range `0.0` to `1.0`.

## Parameters

* **scale**: Purpose unknown. Doesn't appear to affect the result; almost always `0.0`, though the game occasionally passes `1.0`.
* **size**: The text size, from `0.0` to `1.0`.

## Examples

```lua
CreateThread(function()
    while true do
        -- Draw "Hello world" at the center of the screen
        SetTextScale(0.0, 0.5)
        SetTextFont(0)
        SetTextColour(255, 255, 255, 255)
        BeginTextCommandDisplayText("STRING")
        AddTextComponentSubstringPlayerName("Hello world")
        EndTextCommandDisplayText(0.5, 0.5)
        Wait(0)
    end
end)
```

```js
setTick(() => {
    // Draw "Hello world" at the center of the screen
    SetTextScale(0.0, 0.5);
    SetTextFont(0);
    SetTextColour(255, 255, 255, 255);
    BeginTextCommandDisplayText("STRING");
    AddTextComponentSubstringPlayerName("Hello world");
    EndTextCommandDisplayText(0.5, 0.5);
});
```

```cs
Tick += (sender, e) =>
{
    // Draw "Hello world" at the center of the screen
    SetTextScale(0.0f, 0.5f);
    SetTextFont(0);
    SetTextColour(255, 255, 255, 255);
    BeginTextCommandDisplayText("STRING");
    AddTextComponentSubstringPlayerName("Hello world");
    EndTextCommandDisplayText(0.5f, 0.5f);
};
```
