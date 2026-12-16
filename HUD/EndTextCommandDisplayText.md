---
ns: HUD
aliases: ["_DRAW_TEXT"]
---

## END_TEXT_COMMAND_DISPLAY_TEXT

```c
// 0xCD015E5BB0D96A57 0x6F8350CE
void END_TEXT_COMMAND_DISPLAY_TEXT(float x, float y);
```

Draws the text accumulated since the matching [BEGIN_TEXT_COMMAND_DISPLAY_TEXT](#_0x25FBB336DF1804CB) call. `x` and `y` are the screen position as fractions of the screen width and height, from `0.0` to `1.0`; `0.0, 0.0` is the top-left corner and `1.0, 1.0` is the bottom-right. The text renders for the current frame only, so call this every frame to keep it visible.

```
NativeDB Added Parameter 3: int p2
```

## Parameters

* **x**: Horizontal position, from `0.0` (left edge) to `1.0` (right edge).
* **y**: Vertical position, from `0.0` (top edge) to `1.0` (bottom edge).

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
