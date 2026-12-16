---
ns: HUD
---

## SET_TEXT_RENDER_ID

```c
// 0x5F15302936E07111 0xC5C3B7F3
void SET_TEXT_RENDER_ID(int renderId);
```
Sets the render target that subsequent text drawing commands draw to. This lets you draw text onto a registered named render target instead of the main screen.

## Parameters

* **renderId**: The render ID to draw to. Use [GET_DEFAULT_SCRIPT_RENDERTARGET_RENDER_ID](#_0x52F0982D7FD156B6) to reset to the default, or [GET_NAMED_RENDERTARGET_RENDER_ID](#_0x1A6478B61C6BDC3B) to draw to a registered named render target.

## Examples

```lua
-- Draw subsequent text to the render target named "myScreen"
SetTextRenderId(GetNamedRendertargetRenderId("myScreen"))
```

```js
// Draw subsequent text to the render target named "myScreen"
SetTextRenderId(GetNamedRendertargetRenderId("myScreen"));
```

```cs
// Draw subsequent text to the render target named "myScreen"
SetTextRenderId(GetNamedRendertargetRenderId("myScreen"));
```
