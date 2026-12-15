---
ns: FILES
---

## GET_HASH_NAME_FOR_COMPONENT

```c
// 0x0368B3A838070348 0xC8A4BF12
Hash GET_HASH_NAME_FOR_COMPONENT(Entity entity, int componentId, int drawableVariant, int textureVariant);
```

Returns the hash name of a ped component's drawable variant. The component, drawable and texture IDs are the same ones used by [SET_PED_COMPONENT_VARIATION](#_0x262B14F48D29DE80); the currently-equipped values can be read with [GET_PED_DRAWABLE_VARIATION](#_0x67F3780DD425D4FC) and [GET_PED_TEXTURE_VARIATION](#_0x04A355E041E004E6). The returned hash is the Joaat of the drawable's asset name, so it can be compared against model hashes.

## Parameters

* **entity**: The ped to get the component hash name from.
* **componentId**: The component ID (see [SET_PED_COMPONENT_VARIATION](#_0x262B14F48D29DE80)).
* **drawableVariant**: The drawable variant of the component.
* **textureVariant**: The texture variant of the drawable.

## Return value

The hash name of the component's drawable variant.

## Examples

```lua
local ped = PlayerPedId()
local componentId = 3 -- torso

local drawableHash = GetHashNameForComponent(ped, componentId, GetPedDrawableVariation(ped, componentId), GetPedTextureVariation(ped, componentId))
print(drawableHash)
```

```js
const ped = PlayerPedId();
const componentId = 3; // torso

const drawableHash = GetHashNameForComponent(ped, componentId, GetPedDrawableVariation(ped, componentId), GetPedTextureVariation(ped, componentId));
console.log(drawableHash);
```

```cs
int ped = PlayerPedId();
int componentId = 3; // torso

uint drawableHash = GetHashNameForComponent(ped, componentId, GetPedDrawableVariation(ped, componentId), GetPedTextureVariation(ped, componentId));
Debug.WriteLine($"{drawableHash}");
```
