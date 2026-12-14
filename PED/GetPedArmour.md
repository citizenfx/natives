---
ns: PED
---

## GET_PED_ARMOUR

```c
// 0x9483AF821605B1D8 0x2CE311A7
int GET_PED_ARMOUR(Ped ped);
```

Returns the current armour value of the specified ped. Use [SET_PED_ARMOUR](#_0xCEA04D83135264CC) to set it.

## Parameters

* **ped**: The ped to get the armour of.

## Return value

The ped's current armour value, typically between 0 and 100.

## Examples

```lua
local armour = GetPedArmour(PlayerPedId())
```

```js
const armour = GetPedArmour(PlayerPedId());
```

```cs
int armour = GetPedArmour(PlayerPedId());
```
