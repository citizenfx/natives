---
ns: PLAYER
---

## GET_PLAYER_NAME

```c
// 0x6D0DE6A7B5DA71F8 0x406B4B20
char* GET_PLAYER_NAME(Player player);
```

Returns the players name from a specified player index

## Parameters

* **player**: The player index.

## Return value

The name of the queried player, or "**Invalid**" if the player does not exist.

## Examples

```lua
local player = PlayerId()
print(GetPlayerName(player))
```

```js
const player = PlayerId();
console.log(GetPlayerName(player));
```

```cs
int player = PlayerId();
string name = GetPlayerName(player);
Debug.WriteLine(name);
```
