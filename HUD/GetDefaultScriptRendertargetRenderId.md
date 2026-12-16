---
ns: HUD
---

## GET_DEFAULT_SCRIPT_RENDERTARGET_RENDER_ID

```c
// 0x52F0982D7FD156B6 0x8188935F
int GET_DEFAULT_SCRIPT_RENDERTARGET_RENDER_ID();
```

Returns the render ID of the default script render target, which is the main game screen. This native always returns 1. Pass the result to [SET_TEXT_RENDER_ID](#_0x5F15302936E07111) to draw text or scaleform back to the screen after drawing to a named render target.

## Return value

The render ID of the default render target, which is always 1.

## Examples

```lua
local renderId = GetDefaultScriptRendertargetRenderId()
SetTextRenderId(renderId)
```

```js
const renderId = GetDefaultScriptRendertargetRenderId();
SetTextRenderId(renderId);
```

```cs
int renderId = GetDefaultScriptRendertargetRenderId();
SetTextRenderId(renderId);
```
