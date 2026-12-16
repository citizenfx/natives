---
ns: SYSTEM
---
## _LOG10

```c
// 0xE816E655DE37FE20
float _LOG10(float value);
```

Returns the base-10 logarithm of value.

> Note: Prefer the built-in equivalent: `math.log(x, 10)` (Lua), `Math.log10` (JS), and `Math.Log10` (C#).

```
NativeDB Introduced: v1604
```

## Parameters

* **value**: The number to get the base-10 logarithm of. Must be greater than 0.

## Return value

The base-10 logarithm of value.

## Examples

```lua
local log = Log10(100.0) -- 2.0
local logLua = math.log(100.0, 10) -- 2.0
```

```js
const log = Log10(100.0); // 2
const logJs = Math.log10(100.0); // 2
```

```cs
using System;
using static CitizenFX.Core.Native.API;
float log = Log10(100.0f); // 2
float logCs = (float)Math.Log10(100.0); // 2
```
