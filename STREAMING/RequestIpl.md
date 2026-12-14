---
ns: STREAMING
---

## REQUEST_IPL

```c
// 0x41B4893843BBDB74 0x3B70D1DB
void REQUEST_IPL(char* iplName);
```
Requests the specified IPL to be loaded into the world. IPLs add map content such as props and interiors. Use [IS_IPL_ACTIVE](#_0x88A741E44A2B3495) to check whether an IPL is already loaded, and [REMOVE_IPL](#_0xEE6C5AD3ECE0A82D) to unload it.

## Parameters

* **iplName**: The name of the IPL to load, for example `prologue01`.

## Examples

```lua
RequestIpl("prologue01")
while not IsIplActive("prologue01") do
    Wait(0)
end
```

```js
RequestIpl("prologue01");
while (!IsIplActive("prologue01")) {
    await Delay(0);
}
```

```cs
RequestIpl("prologue01");
while (!IsIplActive("prologue01"))
{
    await Delay(0);
}
```
