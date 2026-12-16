---
ns: PED
---

## IS_PED_SWIMMING

```c
// 0x9DE327631295B4C2 0x7AB43DB8
BOOL IS_PED_SWIMMING(Ped ped);
```

Returns whether the specified ped is swimming in water. This returns false while the ped is underwater; use [IS_PED_SWIMMING_UNDER_WATER](#_0xC024869A53992F34) for that.

## Parameters

* **ped**: The ped to check.

## Return value

True if the ped is swimming, false otherwise.

## Examples

```lua
local isSwimming = IsPedSwimming(PlayerPedId())
```

```js
const isSwimming = IsPedSwimming(PlayerPedId());
```

```cs
bool isSwimming = IsPedSwimming(PlayerPedId());
```
