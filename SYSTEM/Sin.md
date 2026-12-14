---
ns: SYSTEM
---
## SIN

```c
// 0x0BADBFA3B172435F 0xBF987F58
float SIN(float value);
```

Returns the sine of the given number.

> Note: Prefer the built-in equivalent: `math.sin` (Lua), `Math.sin` (JS), and `Math.Sin` (C#). The built-ins take radians, while this native takes degrees.

## Parameters

* **value**: The angle in degrees.

## Return value

The sine of the given number

## Examples

```lua
-- Get the heading
local heading = GetEntityHeading(PlayerPedId())
local sin = Sin(heading)
local sinLua = math.sin(heading * (math.pi / 180))
```

```js
const heading = GetEntityHeading(PlayerPedId());
const sin = Sin(heading);
const sinJs = Math.sin(heading * (Math.PI / 180));
```

```cs
using System;
using static CitizenFX.Core.Native.API;
float heading = GetEntityHeading(PlayerPedId());
float sin = Sin(heading);
float sinCs = (float)Math.Sin(heading * (Math.PI / 180.0));
```
