---
ns: PED
---

## GET_NUMBER_OF_PED_DRAWABLE_VARIATIONS

```c
// 0x27561561732A7842 0x9754C27D
int GET_NUMBER_OF_PED_DRAWABLE_VARIATIONS(Ped ped, int componentId);
```

Returns the number of drawable variations available for the specified component on the ped.

## Parameters

* **ped**: The ped handle.
* **componentId**: The component id you want to get the drawable variations of. Refer to [SET_PED_COMPONENT_VARIATION](#_0x262B14F48D29DE80).

## Return value

The number of drawable variations for the given component.

## Examples

```lua
local drawableVariations = GetNumberOfPedDrawableVariations(PlayerPedId(), 3)
```

```js
const drawableVariations = GetNumberOfPedDrawableVariations(PlayerPedId(), 3);
```

```cs
int drawableVariations = GetNumberOfPedDrawableVariations(PlayerPedId(), 3);
```
