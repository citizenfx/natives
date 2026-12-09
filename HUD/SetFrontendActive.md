---
ns: HUD
---

## SET_FRONTEND_ACTIVE

```c
// 0x745711A75AB09277 0x81E1AD32
void SET_FRONTEND_ACTIVE(BOOL active);
```

Sets whether the frontend (pause menu) is active. Passing `false` closes the pause menu. To open the pause menu, use [ACTIVATE_FRONTEND_MENU](#_0xEF01D36B9C9D0C7B) instead.

## Parameters

* **active**: Whether the frontend should be active. `true` shows it, `false` closes it.

## Examples

```lua
-- Close the pause menu if it is currently open
if IsPauseMenuActive() then
    SetFrontendActive(false)
end
```

```js
// Close the pause menu if it is currently open
if (IsPauseMenuActive()) {
    SetFrontendActive(false);
}
```

```cs
// Close the pause menu if it is currently open
if (IsPauseMenuActive())
{
    SetFrontendActive(false);
}
```
