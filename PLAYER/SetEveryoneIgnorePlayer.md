---
ns: PLAYER
---

## SET_EVERYONE_IGNORE_PLAYER

```c
// 0x8EEDA153AD141BA4 0xC915285E
void SET_EVERYONE_IGNORE_PLAYER(Player player, BOOL toggle);
```

Makes all peds ignore the specified player. While ignored, peds won't react to, target, or attack the player.

## Parameters

* **player**: The player that peds should ignore.
* **toggle**: True to make everyone ignore the player, false to restore normal behavior.

## Examples

```lua
SetEveryoneIgnorePlayer(PlayerId(), true)
```

```js
SetEveryoneIgnorePlayer(PlayerId(), true);
```

```cs
SetEveryoneIgnorePlayer(PlayerId(), true);
```
