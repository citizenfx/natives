---
ns: MISC
---

## GET_GAME_TIMER

```c
// 0x9CD27B0045628463 0xA4EA0691
int GET_GAME_TIMER();
```

Returns the time elapsed since the game was started, in milliseconds. This is commonly used to measure time intervals or to timestamp events.

## Return value

The number of milliseconds since the game started.

## Examples

```lua
local start = GetGameTimer()
Citizen.Wait(1000)
local elapsed = GetGameTimer() - start -- about 1000 milliseconds
```

```js
const start = GetGameTimer();
await Delay(1000);
const elapsed = GetGameTimer() - start; // about 1000 milliseconds
```

```cs
int start = GetGameTimer();
await BaseScript.Delay(1000);
int elapsed = GetGameTimer() - start; // about 1000 milliseconds
```
