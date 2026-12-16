---
ns: HUD
---

## LINK_NAMED_RENDERTARGET

```c
// 0xF6C09E276AEB3F2D 0x6844C4B9
void LINK_NAMED_RENDERTARGET(Hash modelHash);
```

Links a registered named render target to a model's texture, so the model (for example a TV or monitor screen) displays the render target. Register the render target first with [REGISTER_NAMED_RENDERTARGET](#_0x57D9C12635E25CE3), then call this with the model to display it on. Check whether a model is already linked with [IS_NAMED_RENDERTARGET_LINKED](#_0x113750538FA31298).

## Parameters

* **modelHash**: The model to link the render target to, e.g. `GetHashKey("prop_monitor_01b")`.

## Examples

```lua
if not IsNamedRendertargetRegistered("tvscreen") then
    RegisterNamedRendertarget("tvscreen", false)
end
if not IsNamedRendertargetLinked(GetHashKey("prop_monitor_01b")) then
    LinkNamedRendertarget(GetHashKey("prop_monitor_01b"))
end
```

```js
if (!IsNamedRendertargetRegistered("tvscreen")) {
    RegisterNamedRendertarget("tvscreen", false);
}
if (!IsNamedRendertargetLinked(GetHashKey("prop_monitor_01b"))) {
    LinkNamedRendertarget(GetHashKey("prop_monitor_01b"));
}
```

```cs
if (!IsNamedRendertargetRegistered("tvscreen"))
{
    RegisterNamedRendertarget("tvscreen", false);
}
if (!IsNamedRendertargetLinked(GetHashKey("prop_monitor_01b")))
{
    LinkNamedRendertarget(GetHashKey("prop_monitor_01b"));
}
```
