---
ns: HUD
aliases: ["_SET_TEXT_ENTRY"]
---

## BEGIN_TEXT_COMMAND_DISPLAY_TEXT

```c
// 0x25FBB336DF1804CB 0x3E35563E
void BEGIN_TEXT_COMMAND_DISPLAY_TEXT(char* text);
```

Begins a text command using the specified GXT label. After this call, use the `ADD_TEXT_COMPONENT_*` natives to fill in any placeholders in the label (for example [ADD_TEXT_COMPONENT_SUBSTRING_PLAYER_NAME](#_0x6C188BE134E074AA) with the generic `STRING` label), then call [END_TEXT_COMMAND_DISPLAY_TEXT](#_0xCD015E5BB0D96A57) to render the result on screen.

## Parameters

* **text**: The GXT label of the text to display. `STRING` is a common generic label that lets you supply the actual text with [ADD_TEXT_COMPONENT_SUBSTRING_PLAYER_NAME](#_0x6C188BE134E074AA).

## Examples

```lua
CreateThread(function()
    while true do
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
    SetTextScale(0.0f, 0.5f);
    SetTextFont(0);
    SetTextColour(255, 255, 255, 255);
    BeginTextCommandDisplayText("STRING");
    AddTextComponentSubstringPlayerName("Hello world");
    EndTextCommandDisplayText(0.5f, 0.5f);
};
```
