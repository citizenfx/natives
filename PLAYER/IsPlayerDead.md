---
ns: PLAYER
---

## IS_PLAYER_DEAD

```c
// 0x424D4687FA1E5652 0x140CA5A8
BOOL IS_PLAYER_DEAD(Player player);
```

Returns whether the specified player's ped is dead.

## Parameters

* **player**: The player index.

## Return value

Whether the player's ped is dead.

## Examples

```lua
if IsPlayerDead(PlayerId()) then
    print("Player is dead")
end
```

```js
if (IsPlayerDead(PlayerId())) {
    console.log("Player is dead");
}
```

```cs
if (IsPlayerDead(PlayerId()))
{
    Debug.WriteLine("Player is dead");
}
```
