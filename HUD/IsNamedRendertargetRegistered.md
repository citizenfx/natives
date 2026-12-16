---
ns: HUD
---

## IS_NAMED_RENDERTARGET_REGISTERED

```c
// 0x78DCDC15C9F116B4 0x284057F5
BOOL IS_NAMED_RENDERTARGET_REGISTERED(char* name);
```
Returns whether a named render target has been registered with [REGISTER_NAMED_RENDERTARGET](#_0x57D9C12635E25CE3).

## Parameters

* **name**: The name of the render target to check.

## Return value

`true` if the render target is registered, `false` otherwise.

## Examples

```lua
local isRegistered = IsNamedRendertargetRegistered("myScreen")
```

```js
const isRegistered = IsNamedRendertargetRegistered("myScreen");
```

```cs
bool isRegistered = IsNamedRendertargetRegistered("myScreen");
```
