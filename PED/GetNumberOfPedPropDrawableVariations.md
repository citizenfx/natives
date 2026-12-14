---
ns: PED
---

## GET_NUMBER_OF_PED_PROP_DRAWABLE_VARIATIONS

```c
// 0x5FAF9754E789FB47 0xC9780B95
int GET_NUMBER_OF_PED_PROP_DRAWABLE_VARIATIONS(Ped ped, int propId);
```

Returns the number of drawable variations available for the specified prop on the ped.

## Parameters

* **ped**: The ped handle.
* **propId**: The prop id you want to get the drawable variations of. Refer to [SET_PED_PROP_INDEX](#_0x93376B65A266EB5F).

## Return value

The number of drawable variations for the given prop.

## Examples

```lua
local drawableVariations = GetNumberOfPedPropDrawableVariations(PlayerPedId(), 0)
```

```js
const drawableVariations = GetNumberOfPedPropDrawableVariations(PlayerPedId(), 0);
```

```cs
int drawableVariations = GetNumberOfPedPropDrawableVariations(PlayerPedId(), 0);
```
