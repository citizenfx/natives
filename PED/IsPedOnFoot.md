---
ns: PED
---

## IS_PED_ON_FOOT

```c
// 0x01FEE67DB37F59B2 0xC60D0785
BOOL IS_PED_ON_FOOT(Ped ped);
```

Returns whether the specified ped is on foot, meaning it is not inside a vehicle.

## Parameters

* **ped**: The ped to check.

## Return value

True if the ped is on foot, false otherwise.

## Examples

```lua
local isOnFoot = IsPedOnFoot(PlayerPedId())
```

```js
const isOnFoot = IsPedOnFoot(PlayerPedId());
```

```cs
bool isOnFoot = IsPedOnFoot(PlayerPedId());
```
