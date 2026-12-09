---
ns: HUD
---

## HIDE_HUD_COMPONENT_THIS_FRAME

```c
// 0x6806C51AD12B83B8 0xDB2D0762
void HIDE_HUD_COMPONENT_THIS_FRAME(int id);
```

This function hides various HUD (Heads-up Display) components.

It only hides the component for the current frame, so call it every frame to keep a component hidden.

Listed below are the integers and the corresponding HUD component.

- 1 : WANTED_STARS
- 2 : WEAPON_ICON
- 3 : CASH
- 4 : MP_CASH
- 5 : MP_MESSAGE
- 6 : VEHICLE_NAME
- 7 : AREA_NAME
- 8 : VEHICLE_CLASS
- 9 : STREET_NAME
- 10 : HELP_TEXT
- 11 : FLOATING_HELP_TEXT_1
- 12 : FLOATING_HELP_TEXT_2
- 13 : CASH_CHANGE
- 14 : RETICLE
- 15 : SUBTITLE_TEXT
- 16 : RADIO_STATIONS
- 17 : SAVING_GAME
- 18 : GAME_STREAM
- 19 : WEAPON_WHEEL
- 20 : WEAPON_WHEEL_STATS
- 21 : HUD_COMPONENTS
- 22 : HUD_WEAPONS

These integers also work for the [`SHOW_HUD_COMPONENT_THIS_FRAME`](#_0x0B4DF1FA60C0E664) native, but instead shows the HUD Component.

## Parameters

* **id**: The HUD component to hide, from the list above.

## Examples

```lua
CreateThread(function()
    while true do
        HideHudComponentThisFrame(6) -- VEHICLE_NAME
        Wait(0)
    end
end)
```

```js
setTick(() => {
    HideHudComponentThisFrame(6); // VEHICLE_NAME
});
```

```cs
Tick += (sender, e) => HideHudComponentThisFrame(6); // VEHICLE_NAME
```
