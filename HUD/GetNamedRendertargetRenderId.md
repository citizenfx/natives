---
ns: HUD
---

## GET_NAMED_RENDERTARGET_RENDER_ID

```c
// 0x1A6478B61C6BDC3B 0xF9D7A401
int GET_NAMED_RENDERTARGET_RENDER_ID(char* name);
```

Returns the render ID of a registered named render target. The render target must be registered first with [REGISTER_NAMED_RENDERTARGET](#_0x57D9C12635E25CE3). Pass the returned ID to [SET_TEXT_RENDER_ID](#_0x5F15302936E07111) to draw text or scaleform onto the render target.

## Parameters

* **name**: The name of the registered render target, as passed to [REGISTER_NAMED_RENDERTARGET](#_0x57D9C12635E25CE3).

## Return value

The render ID of the named render target.

## Examples

```lua
local renderId = GetNamedRendertargetRenderId("tvscreen")
SetTextRenderId(renderId)
```

```js
const renderId = GetNamedRendertargetRenderId("tvscreen");
SetTextRenderId(renderId);
```

```cs
int renderId = GetNamedRendertargetRenderId("tvscreen");
SetTextRenderId(renderId);
```
