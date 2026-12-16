---
ns: HUD
---

## RELEASE_NAMED_RENDERTARGET

```c
// 0xE9F6FFE837354DD4 0xD3F6C892
BOOL RELEASE_NAMED_RENDERTARGET(char* name);
```
Releases a named render target previously registered with [REGISTER_NAMED_RENDERTARGET](#_0x57D9C12635E25CE3).

## Parameters

* **name**: The name of the render target to release.

## Return value

`true` if the render target was released successfully, `false` otherwise.

## Examples

```lua
local released = ReleaseNamedRendertarget("myScreen")
```

```js
const released = ReleaseNamedRendertarget("myScreen");
```

```cs
bool released = ReleaseNamedRendertarget("myScreen");
```
