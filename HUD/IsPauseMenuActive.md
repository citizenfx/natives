---
ns: HUD
---

## IS_PAUSE_MENU_ACTIVE

```c
// 0xB0034A223497FFCB 0xD3600591
BOOL IS_PAUSE_MENU_ACTIVE();
```
Returns whether the pause menu is currently open.

## Return value

`true` if the pause menu is open, `false` otherwise.

## Examples

```lua
local isPaused = IsPauseMenuActive()
```

```js
const isPaused = IsPauseMenuActive();
```

```cs
bool isPaused = IsPauseMenuActive();
```
