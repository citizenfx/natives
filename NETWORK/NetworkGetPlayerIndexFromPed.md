---
ns: NETWORK
aliases: ["0x6C0E2E0125610278"]
---

## NETWORK_GET_PLAYER_INDEX_FROM_PED

```c
// 0x6C0E2E0125610278 0x40DBF464
Player NETWORK_GET_PLAYER_INDEX_FROM_PED(Ped ped);
```

Returns the player index of the player controlling the specified ped, or -1 if the ped is not controlled by a player.

## Parameters

* **ped**: The ped to get the controlling player for.

## Return value

The controlling player's index (0-31), or -1 if the ped is not controlled by a player.

## Examples

```lua
local playerIndex = NetworkGetPlayerIndexFromPed(ped)
if playerIndex ~= -1 then
    print(playerIndex)
end
```

```js
const playerIndex = NetworkGetPlayerIndexFromPed(ped);
if (playerIndex !== -1) {
    console.log(playerIndex);
}
```

```cs
int playerIndex = NetworkGetPlayerIndexFromPed(ped);
if (playerIndex != -1)
{
    Debug.WriteLine(playerIndex);
}
```
