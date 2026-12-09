---
ns: NETWORK
---

## NETWORK_SET_IN_SPECTATOR_MODE

```c
// 0x423DE3854BB50894 0x5C4C8458
void NETWORK_SET_IN_SPECTATOR_MODE(BOOL toggle, Ped playerPed);
```

Puts the local player into spectator mode, or takes them out of it. While spectating, the player's camera follows the specified ped.

## Parameters

* **toggle**: Whether to enter (`true`) or leave (`false`) spectator mode.
* **playerPed**: The ped to spectate.

## Examples

```lua
NetworkSetInSpectatorMode(true, targetPed)
-- camera now follows targetPed
NetworkSetInSpectatorMode(false, targetPed)
```

```js
NetworkSetInSpectatorMode(true, targetPed);
// camera now follows targetPed
NetworkSetInSpectatorMode(false, targetPed);
```

```cs
NetworkSetInSpectatorMode(true, targetPed);
// camera now follows targetPed
NetworkSetInSpectatorMode(false, targetPed);
```
