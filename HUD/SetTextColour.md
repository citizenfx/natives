---
ns: HUD
---

## SET_TEXT_COLOUR

```c
// 0xBE6B23FFA53FB442 0xE54DD2C8
void SET_TEXT_COLOUR(int red, int green, int blue, int alpha);
```

Sets the colour of the text drawn by the next [END_TEXT_COMMAND_DISPLAY_TEXT](#_0xCD015E5BB0D96A57) call. Each component is an integer in the range `0` to `255`, in RGBA order.

## Parameters

* **red**: Red component, from `0` to `255`.
* **green**: Green component, from `0` to `255`.
* **blue**: Blue component, from `0` to `255`.
* **alpha**: Opacity, from `0` (fully transparent) to `255` (fully opaque).

## Examples

```lua
CreateThread(function()
    while true do
        -- Draw red text at the center of the screen
        SetTextScale(0.0, 0.5)
        SetTextFont(0)
        SetTextColour(255, 0, 0, 255)
        BeginTextCommandDisplayText("STRING")
        AddTextComponentSubstringPlayerName("Hello world")
        EndTextCommandDisplayText(0.5, 0.5)
        Wait(0)
    end
end)
```

```js
setTick(() => {
    // Draw red text at the center of the screen
    SetTextScale(0.0, 0.5);
    SetTextFont(0);
    SetTextColour(255, 0, 0, 255);
    BeginTextCommandDisplayText("STRING");
    AddTextComponentSubstringPlayerName("Hello world");
    EndTextCommandDisplayText(0.5, 0.5);
});
```

```cs
Tick += (sender, e) =>
{
    // Draw red text at the center of the screen
    SetTextScale(0.0f, 0.5f);
    SetTextFont(0);
    SetTextColour(255, 0, 0, 255);
    BeginTextCommandDisplayText("STRING");
    AddTextComponentSubstringPlayerName("Hello world");
    EndTextCommandDisplayText(0.5f, 0.5f);
};
```
