---
ns: MISC
---

## GET_RANDOM_INT_IN_RANGE

```c
// 0xD53343AA4FB7DD28 0x4051115B
int GET_RANDOM_INT_IN_RANGE(int startRange, int endRange);
```

Returns a random integer between `startRange` (inclusive) and `endRange` (exclusive).

> Note: Prefer `math.random` (Lua), `Math.random` (JS), and `System.Random` (C#).

## Parameters

* **startRange**: The lower bound of the range, inclusive.
* **endRange**: The upper bound of the range, exclusive. The returned value will never equal this value.

## Return value

A random integer in the range [startRange, endRange).

## Examples

```lua
local random = GetRandomIntInRange(1, 11) -- 1 to 10
```

```js
const random = GetRandomIntInRange(1, 11); // 1 to 10
```

```cs
int random = GetRandomIntInRange(1, 11); // 1 to 10
```
