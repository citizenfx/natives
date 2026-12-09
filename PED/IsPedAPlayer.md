---
ns: PED
---

## IS_PED_A_PLAYER

```c
// 0x12534C348C6CB68B 0x404794CA
BOOL IS_PED_A_PLAYER(Ped ped);
```

Returns whether the specified ped is a player ped, i.e. a ped controlled by a player rather than an AI-controlled NPC. Internally this checks that the ped's `CPed` has a valid `CPlayerInfo` pointer.

Use [NETWORK_GET_PLAYER_INDEX_FROM_PED](#_0x6C0E2E0125610278) to get the player index from a player ped.

## Parameters

* **ped**: The ped to check.

## Return value

True if the ped is a player ped, false otherwise.

## Examples

```lua
local ped = GetPlayerPed(-1)

if IsPedAPlayer(ped) then
    local player = NetworkGetPlayerIndexFromPed(ped)
    print('Ped belongs to player ' .. player)
end
```

```js
const ped = GetPlayerPed(-1);

if (IsPedAPlayer(ped)) {
    const player = NetworkGetPlayerIndexFromPed(ped);
    console.log(`Ped belongs to player ${player}`);
}
```

```cs
int ped = GetPlayerPed(-1);

if (IsPedAPlayer(ped))
{
    int player = NetworkGetPlayerIndexFromPed(ped);
    Debug.WriteLine($"Ped belongs to player {player}");
}
```
