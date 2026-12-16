---
ns: SYSTEM
---
## ROUND

```c
// 0xF2DB717A73826179 0x323B0E24
int ROUND(float value);
```

Rounds a float to the nearest whole number. Values exactly halfway between two whole numbers round up, toward positive infinity.

> Note: Prefer the built-in equivalent: `math.round` (Lua), `Math.round` (JS), and `Math.Round` (C#). C#'s `Math.Round` defaults to banker's rounding, so pass `MidpointRounding.ToPositiveInfinity` to match the half-up behavior.

## Parameters

* **value**: The number to round.

## Return value

The value rounded to the nearest whole number.

## Examples

```lua
local rounded = Round(1.5) -- 2
local roundedNeg = Round(-1.5) -- -1 (halves round up)
local roundedLua = math.round(1.5) -- 2
```

```js
const rounded = Round(1.5); // 2
const roundedNeg = Round(-1.5); // -1 (halves round up)
const roundedJs = Math.round(1.5); // 2
```

```cs
using System;
using static CitizenFX.Core.Native.API;
int rounded = Round(1.5f); // 2
int roundedNeg = Round(-1.5f); // -1 (halves round up)
int roundedCs = (int)Math.Round(1.5, MidpointRounding.ToPositiveInfinity); // 2
```
