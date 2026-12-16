---
ns: STREAMING
---

## IS_IPL_ACTIVE

```c
// 0x88A741E44A2B3495 0xB2C33714
BOOL IS_IPL_ACTIVE(char* iplName);
```

Returns whether the specified IPL is currently active. IPLs are loaded with [REQUEST_IPL](#_0x41B4893843BBDB74) and unloaded with [REMOVE_IPL](#_0xEE6C5AD3ECE0A82D).

## Parameters

* **iplName**: The name of the IPL to check.

## Return value

`true` if the IPL is active, otherwise `false`.

## Examples

```lua
if not IsIplActive("ufo") then
    RequestIpl("ufo")
end
```

```js
if (!IsIplActive("ufo")) {
    RequestIpl("ufo");
}
```

```cs
if (!IsIplActive("ufo"))
{
    RequestIpl("ufo");
}
```
