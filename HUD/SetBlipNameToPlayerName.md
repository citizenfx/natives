---
ns: HUD
---

## SET_BLIP_NAME_TO_PLAYER_NAME

```c
// 0x127DE7B20C60A6A3 0x03A0B8F9
void SET_BLIP_NAME_TO_PLAYER_NAME(Blip blip, Player player);
```

Sets a blip's name to the name of the specified player, the same value returned by [GET_PLAYER_NAME](#_0x6D0DE6A7B5DA71F8). Use this to label blips with a player's name instead of setting custom text.

## Parameters

* **blip**: The blip to rename.
* **player**: The player whose name is applied to the blip.

## Examples

```lua
local blip = AddBlipForCoord(200.0, 200.0, 5.0)
SetBlipNameToPlayerName(blip, PlayerId())
```

```js
const blip = AddBlipForCoord(200.0, 200.0, 5.0);
SetBlipNameToPlayerName(blip, PlayerId());
```

```cs
int blip = AddBlipForCoord(200.0f, 200.0f, 5.0f);
SetBlipNameToPlayerName(blip, PlayerId());
```
