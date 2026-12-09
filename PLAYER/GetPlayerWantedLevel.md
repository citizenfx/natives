---
ns: PLAYER
---

## GET_PLAYER_WANTED_LEVEL

```c
// 0xE28E54788CE8F12D 0xBDCDD163
int GET_PLAYER_WANTED_LEVEL(Player player);
```

Returns the wanted level of the specified player, from 0 (no wanted level) to 5 (maximum).

## Parameters

* **player**: The player index.

## Return value

The player's current wanted level (0-5).

## Examples

```lua
local wantedLevel = GetPlayerWantedLevel(PlayerId())
print(wantedLevel)
```

```js
const wantedLevel = GetPlayerWantedLevel(PlayerId());
console.log(wantedLevel);
```

```cs
int wantedLevel = GetPlayerWantedLevel(PlayerId());
Debug.WriteLine(wantedLevel);
```
