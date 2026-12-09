---
ns: PED
---

## IS_PED_SWIMMING_UNDER_WATER

```c
// 0xC024869A53992F34 0x0E8D524F
BOOL IS_PED_SWIMMING_UNDER_WATER(Ped ped);
```

Returns whether the specified ped is swimming below the water surface. See [IS_ENTITY_IN_WATER](#_0xCFB0A0D8EDD145A3) to check whether the ped is in water, including on the surface.

## Parameters

* **ped**: The ped to check.

## Return value

True if the ped is swimming under water, false otherwise.

## Examples

```lua
if IsPedSwimmingUnderWater(PlayerPedId()) then
    print('Player is under water')
end
```

```js
if (IsPedSwimmingUnderWater(PlayerPedId())) {
    console.log('Player is under water');
}
```

```cs
if (IsPedSwimmingUnderWater(PlayerPedId()))
{
    Debug.WriteLine("Player is under water");
}
```
