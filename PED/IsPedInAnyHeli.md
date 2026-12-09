---
ns: PED
---

## IS_PED_IN_ANY_HELI

```c
// 0x298B91AE825E5705 0x7AB5523B
BOOL IS_PED_IN_ANY_HELI(Ped ped);
```

Returns whether the specified ped is currently in a helicopter. See [IS_PED_IN_ANY_VEHICLE](#_0x997ABD671D25CA0B) to check for any vehicle, or [IS_PED_IN_ANY_PLANE](#_0x5FFF4CFC74D8FB80) for fixed-wing aircraft.

## Parameters

* **ped**: The ped to check.

## Return value

True if the ped is in a helicopter, false otherwise.

## Examples

```lua
if IsPedInAnyHeli(PlayerPedId()) then
    print('Player is in a helicopter')
end
```

```js
if (IsPedInAnyHeli(PlayerPedId())) {
    console.log('Player is in a helicopter');
}
```

```cs
if (IsPedInAnyHeli(PlayerPedId()))
{
    Debug.WriteLine("Player is in a helicopter");
}
```
