---
ns: STREAMING
---

## REMOVE_IPL

```c
// 0xEE6C5AD3ECE0A82D 0xDF7CBD36
void REMOVE_IPL(char* iplName);
```

Removes an interior or prop IPL (interior proxy) from the world, undoing a previous [REQUEST_IPL](#_0x41B4893843BBDB74). The IPL remains removed until it is requested again.

IPL list can be found [here](https://gist.github.com/4mmonium/4c8a076b5f712a7cc64666003009a2e7).

## Parameters

* **iplName**: The name of the IPL to remove.

## Examples

```lua
RequestIpl("ufo")
while not IsIplActive("ufo") do
  Wait(0)
end

-- use the interior or prop

RemoveIpl("ufo")
```

```js
RequestIpl("ufo");
while (!IsIplActive("ufo")) {
  await Delay(0);
}

// use the interior or prop

RemoveIpl("ufo");
```

```cs
RequestIpl("ufo");
while (!IsIplActive("ufo"))
{
  await BaseScript.Delay(0);
}

// use the interior or prop

RemoveIpl("ufo");
```
