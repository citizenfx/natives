---
ns: NETWORK
---

## NETWORK_IS_PLAYER_ACTIVE

```c
// 0xB8DFD30D6973E135 0x43657B17
BOOL NETWORK_IS_PLAYER_ACTIVE(Player player);
```

Returns whether the specified player is currently active in the session. Use this to check whether a player is present before interacting with them or sending them network data.

## Parameters

* **player**: The player index to check.

## Return value

True if the player is active, false otherwise.

## Examples

```lua
if NetworkIsPlayerActive(player) then
    print('player is active')
end
```

```js
if (NetworkIsPlayerActive(player)) {
  console.log('player is active');
}
```

```cs
if (NetworkIsPlayerActive(player))
{
    Debug.WriteLine("player is active");
}
```
