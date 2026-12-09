---
ns: HUD
---

## SET_TEXT_RIGHT_JUSTIFY

```c
// 0x6B3C4650BC8BEE47 0x45B60520
void SET_TEXT_RIGHT_JUSTIFY(BOOL toggle);
```

Sets whether the text drawn by the next [END_TEXT_COMMAND_DISPLAY_TEXT](#_0xCD015E5BB0D96A57) call is right-aligned relative to its draw position. When enabled, the text extends to the left of the position instead of the right.

## Parameters

* **toggle**: Pass `true` to right-align the text, `false` for the default left alignment.

## Examples

```lua
CreateThread(function()
    while true do
        -- Draw text whose right edge sits at the horizontal center of the screen
        SetTextScale(0.0, 0.5)
        SetTextFont(0)
        SetTextColour(255, 255, 255, 255)
        SetTextRightJustify(true)
        BeginTextCommandDisplayText("STRING")
        AddTextComponentSubstringPlayerName("Hello world")
        EndTextCommandDisplayText(0.5, 0.5)
        Wait(0)
    end
end)
```

```js
setTick(() => {
    // Draw text whose right edge sits at the horizontal center of the screen
    SetTextScale(0.0, 0.5);
    SetTextFont(0);
    SetTextColour(255, 255, 255, 255);
    SetTextRightJustify(true);
    BeginTextCommandDisplayText("STRING");
    AddTextComponentSubstringPlayerName("Hello world");
    EndTextCommandDisplayText(0.5, 0.5);
});
```

```cs
Tick += (sender, e) =>
{
    // Draw text whose right edge sits at the horizontal center of the screen
    SetTextScale(0.0f, 0.5f);
    SetTextFont(0);
    SetTextColour(255, 255, 255, 255);
    SetTextRightJustify(true);
    BeginTextCommandDisplayText("STRING");
    AddTextComponentSubstringPlayerName("Hello world");
    EndTextCommandDisplayText(0.5f, 0.5f);
};
```
