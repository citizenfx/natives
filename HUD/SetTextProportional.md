---
ns: HUD
---

## SET_TEXT_PROPORTIONAL

```c
// 0x038C1F517D7FDCF8 0xF49D8A08
void SET_TEXT_PROPORTIONAL(BOOL p0);
```

Sets whether the font uses proportional spacing for the text drawn by the next [END_TEXT_COMMAND_DISPLAY_TEXT](#_0xCD015E5BB0D96A57) call. With proportional spacing each character only takes up the width of its glyph; without it, characters are placed at a fixed width.

## Parameters

* **p0**: Pass `true` to enable proportional font spacing, `false` for fixed-width spacing.

## Examples

```lua
CreateThread(function()
    while true do
        -- Draw text with proportional font spacing at the center of the screen
        SetTextScale(0.0, 0.5)
        SetTextFont(0)
        SetTextColour(255, 255, 255, 255)
        SetTextProportional(true)
        BeginTextCommandDisplayText("STRING")
        AddTextComponentSubstringPlayerName("Hello world")
        EndTextCommandDisplayText(0.5, 0.5)
        Wait(0)
    end
end)
```

```js
setTick(() => {
    // Draw text with proportional font spacing at the center of the screen
    SetTextScale(0.0, 0.5);
    SetTextFont(0);
    SetTextColour(255, 255, 255, 255);
    SetTextProportional(true);
    BeginTextCommandDisplayText("STRING");
    AddTextComponentSubstringPlayerName("Hello world");
    EndTextCommandDisplayText(0.5, 0.5);
});
```

```cs
Tick += (sender, e) =>
{
    // Draw text with proportional font spacing at the center of the screen
    SetTextScale(0.0f, 0.5f);
    SetTextFont(0);
    SetTextColour(255, 255, 255, 255);
    SetTextProportional(true);
    BeginTextCommandDisplayText("STRING");
    AddTextComponentSubstringPlayerName("Hello world");
    EndTextCommandDisplayText(0.5f, 0.5f);
};
```
