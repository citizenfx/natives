---
ns: PLAYER
---

## SET_ALL_RANDOM_PEDS_FLEE

```c
// 0x056E0FE8534C2949 0x49EAE968
void SET_ALL_RANDOM_PEDS_FLEE(Player player, BOOL toggle);
```

Sets whether all random peds will run away from the player if they are agitated (threatened) (bool=true), or if they will stand their ground (bool=false).

## Parameters

* **player**: The Player ID for whom you want to set this behavior.
* **toggle**: true/false.
