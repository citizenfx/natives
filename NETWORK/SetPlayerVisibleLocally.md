---
ns: NETWORK
---

## SET_PLAYER_VISIBLE_LOCALLY

```c
// 0xFAA10F1FAFB11AF2 0xBA2BB4B4
void SET_PLAYER_VISIBLE_LOCALLY(Player player, BOOL toggle);
```

Sets whether a player is visible to the local player. This only affects the current client; it does not change how other players see each other. Set `toggle` to `false` to hide the player's ped, or `true` to show it again. See also [SET_LOCAL_PLAYER_VISIBLE_LOCALLY](#_0x7619364C82D3BF14).

## Parameters

* **player**: The player whose visibility to change.
* **toggle**: Whether the player should be visible (`true`) or hidden (`false`) on the local client.

## Examples

```lua
-- Hide the local player from view
SetPlayerVisibleLocally(PlayerId(), false)
Wait(5000)
-- Show the local player again
SetPlayerVisibleLocally(PlayerId(), true)
```

```js
SetPlayerVisibleLocally(PlayerId(), false);
await Delay(5000);
SetPlayerVisibleLocally(PlayerId(), true);
```

```cs
SetPlayerVisibleLocally(PlayerId(), false);
await BaseScript.Delay(5000);
SetPlayerVisibleLocally(PlayerId(), true);
```
