---
ns: PLAYER
---

## SET_MAX_WANTED_LEVEL

```c
// 0xAA5F02DB48D704B9 0x665A06F5
void SET_MAX_WANTED_LEVEL(int maxWantedLevel);
```

Sets the maximum wanted level the player can reach. The wanted level is capped at this value.

## Parameters

* **maxWantedLevel**: The maximum wanted level, between 0 and 5.

## Examples

```lua
SetMaxWantedLevel(3)
-- the wanted level can no longer exceed 3
```

```js
SetMaxWantedLevel(3);
// the wanted level can no longer exceed 3
```

```cs
SetMaxWantedLevel(3);
// the wanted level can no longer exceed 3
```
