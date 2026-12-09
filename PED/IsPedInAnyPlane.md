---
ns: PED
---

## IS_PED_IN_ANY_PLANE

```c
// 0x5FFF4CFC74D8FB80 0x51BBCE7E
BOOL IS_PED_IN_ANY_PLANE(Ped ped);
```

Returns whether the specified ped is currently in a plane (fixed-wing aircraft). See [IS_PED_IN_ANY_VEHICLE](#_0x997ABD671D25CA0B) to check for any vehicle, or [IS_PED_IN_ANY_HELI](#_0x298B91AE825E5705) for helicopters.

## Parameters

* **ped**: The ped to check.

## Return value

True if the ped is in a plane, false otherwise.

## Examples

```lua
if IsPedInAnyPlane(PlayerPedId()) then
    print('Player is in a plane')
end
```

```js
if (IsPedInAnyPlane(PlayerPedId())) {
    console.log('Player is in a plane');
}
```

```cs
if (IsPedInAnyPlane(PlayerPedId()))
{
    Debug.WriteLine("Player is in a plane");
}
```
