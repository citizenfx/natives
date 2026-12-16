---
ns: HUD
---

## REGISTER_NAMED_RENDERTARGET

```c
// 0x57D9C12635E25CE3 0xFAE5D6F0
BOOL REGISTER_NAMED_RENDERTARGET(char* name, BOOL p1);
```

Registers a render target under the given `name`, allowing it to be referenced by that name later. Named render targets are used to render into a model's geometry from a shader: after registering, the target is linked to a model with [LINK_NAMED_RENDERTARGET](#_0xF6C09E276AEB3F2D), its render id is fetched with [GET_NAMED_RENDERTARGET_RENDER_ID](#_0x1A6478B61C6BDC3B), and it is released with [RELEASE_NAMED_RENDERTARGET](#_0xE9F6FFE837354DD4).

## Parameters

* **name**: The name to register the render target under. Used to look the render target up by name afterwards.
* **p1**: Unknown. Typically `false`.

## Return value

Whether the render target was registered successfully.

## Examples

```lua
local registered = RegisterNamedRendertarget("my_screen", false)
```

```js
const registered = RegisterNamedRendertarget("my_screen", false);
```

```cs
bool registered = RegisterNamedRendertarget("my_screen", false);
```
