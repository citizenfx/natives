---
ns: PED
---

## GET_NUMBER_OF_PED_TEXTURE_VARIATIONS

```c
// 0x8F7156A3142A6BAD 0x83D9FBE7
int GET_NUMBER_OF_PED_TEXTURE_VARIATIONS(Ped ped, int componentId, int drawableId);
```

Returns the number of texture variations available for a drawable of the specified ped component.

## Parameters

* **ped**: The ped handle.
* **componentId**: The component id you want to get the texture variations of. Refer to [SET_PED_COMPONENT_VARIATION](#_0x262B14F48D29DE80).
* **drawableId**: The drawable id of the component you want to get the texture variations of. Refer to [GET_NUMBER_OF_PED_DRAWABLE_VARIATIONS](#_0x27561561732A7842).

## Return value

The number of texture variations for the given drawable.

## Examples

```lua
local textureVariations = GetNumberOfPedTextureVariations(PlayerPedId(), 3, 0)
```

```js
const textureVariations = GetNumberOfPedTextureVariations(PlayerPedId(), 3, 0);
```

```cs
int textureVariations = GetNumberOfPedTextureVariations(PlayerPedId(), 3, 0);
```
