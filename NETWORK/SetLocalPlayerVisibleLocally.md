---
ns: NETWORK
---

## SET_LOCAL_PLAYER_VISIBLE_LOCALLY

```c
// 0x7619364C82D3BF14 0x324B56DB
void SET_LOCAL_PLAYER_VISIBLE_LOCALLY(BOOL p0);
```

Sets whether the local player's ped is visible on the local client's screen. This only affects your own view; use [SET_PLAYER_VISIBLE_LOCALLY](#_0xFAA10F1FAFB11AF2) to control visibility for other players.

## Parameters

* **p0**: True to make the local player visible, false to hide it.

## Examples

```lua
-- Hide the local player on your own screen
SetLocalPlayerVisibleLocally(false)
```

```js
// Hide the local player on your own screen
SetLocalPlayerVisibleLocally(false);
```

```cs
// Hide the local player on your own screen
SetLocalPlayerVisibleLocally(false);
```
