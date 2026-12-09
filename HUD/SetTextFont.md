---
ns: HUD
---

## SET_TEXT_FONT

```c
// 0x66E0276CC5F6B9DA 0x80BC530D
void SET_TEXT_FONT(int fontType);
```

Selects the font used by the text drawn by the next [END_TEXT_COMMAND_DISPLAY_TEXT](#_0xCD015E5BB0D96A57) call. Available fonts are `0` (standard), `1` (cursive), `2` (Rockstar Tag), `3` (leaderboard), `4` (condensed), `5` (fixed-width numbers), `6` (condensed, not gamer name), `7` (Pricedown) and `8` (taxi).

## Parameters

* **fontType**: The font to use for subsequent text. `0` is the default standard font.

## Examples

```lua
CreateThread(function()
    while true do
        -- Draw text using the Pricedown font at the center of the screen
        SetTextScale(0.0, 0.5)
        SetTextFont(7)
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
    // Draw text using the Pricedown font at the center of the screen
    SetTextScale(0.0, 0.5);
    SetTextFont(7);
    SetTextColour(255, 255, 255, 255);
    BeginTextCommandDisplayText("STRING");
    AddTextComponentSubstringPlayerName("Hello world");
    EndTextCommandDisplayText(0.5, 0.5);
});
```

```cs
Tick += (sender, e) =>
{
    // Draw text using the Pricedown font at the center of the screen
    SetTextScale(0.0f, 0.5f);
    SetTextFont(7);
    SetTextColour(255, 255, 255, 255);
    BeginTextCommandDisplayText("STRING");
    AddTextComponentSubstringPlayerName("Hello world");
    EndTextCommandDisplayText(0.5f, 0.5f);
};
```
