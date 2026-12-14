---
ns: NETWORK
---

## NETWORK_SET_FRIENDLY_FIRE_OPTION

```c
// 0xF808475FA571D823 0x6BAF95FA
void NETWORK_SET_FRIENDLY_FIRE_OPTION(BOOL toggle);
```

Sets whether friendly fire is enabled for the local player. When enabled, you can damage other players; disable it to prevent that, as in passive mode.

## Parameters

* **toggle**: True to enable friendly fire, false to disable it.

## Examples

```lua
-- Disable friendly fire
NetworkSetFriendlyFireOption(false)
```

```js
// Disable friendly fire
NetworkSetFriendlyFireOption(false);
```

```cs
// Disable friendly fire
NetworkSetFriendlyFireOption(false);
```
