---
ns: HUD
---

## SET_TEXT_CENTRE

```c
// 0xC02F4DBFB51D988B 0xE26D39A1
void SET_TEXT_CENTRE(BOOL align);
```
Sets whether text drawn after this call is horizontally centered on the screen.

## Parameters

* **align**: `true` to center text around the X position passed to the draw command, `false` to start the text at that position.

## Examples

```lua
-- Center text drawn after this call
SetTextCentre(true)
```

```js
// Center text drawn after this call
SetTextCentre(true);
```

```cs
// Center text drawn after this call
SetTextCentre(true);
```
