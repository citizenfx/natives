---
ns: FILES
---

## GET_HASH_NAME_FOR_PROP

```c
// 0x5D6160275CAEC8DD 0x7D876DC0
Hash GET_HASH_NAME_FOR_PROP(Entity entity, int componentId, int propIndex, int propTextureIndex);
```

Returns the hash name of a ped prop's drawable variant. The component ID is the prop anchor point (0 = hats, 1 = glasses, etc.), and the prop and texture indices are the same ones used by [SET_PED_PROP_INDEX](#_0x93376B65A266EB5F); the currently-equipped values can be read with [GET_PED_PROP_INDEX](#_0x898CC20EA75BACD8) and [GET_PED_PROP_TEXTURE_INDEX](#_0xE131A28626F81AB2). The returned hash is the Joaat of the prop's asset name, so it can be compared against model hashes.

## Parameters

* **entity**: The ped to get the prop hash name from.
* **componentId**: The prop anchor point ID (see [SET_PED_PROP_INDEX](#_0x93376B65A266EB5F)).
* **propIndex**: The prop drawable index.
* **propTextureIndex**: The prop texture index.

## Return value

The hash name of the prop drawable variant, or 0 or -1 if there is no matching drawable.

## Examples

```lua
local ped = PlayerPedId()
local componentId = 0 -- hats

local propHash = GetHashNameForProp(ped, componentId, GetPedPropIndex(ped, componentId), GetPedPropTextureIndex(ped, componentId))
print(propHash)
```

```js
const ped = PlayerPedId();
const componentId = 0; // hats

const propHash = GetHashNameForProp(ped, componentId, GetPedPropIndex(ped, componentId), GetPedPropTextureIndex(ped, componentId));
console.log(propHash);
```

```cs
int ped = PlayerPedId();
int componentId = 0; // hats

uint propHash = GetHashNameForProp(ped, componentId, GetPedPropIndex(ped, componentId), GetPedPropTextureIndex(ped, componentId));
Debug.WriteLine($"{propHash}");
```
