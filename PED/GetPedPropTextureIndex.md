---
ns: PED
---

## GET_PED_PROP_TEXTURE_INDEX

```c
// 0xE131A28626F81AB2 0x922A6653
int GET_PED_PROP_TEXTURE_INDEX(Ped ped, int componentId);
```

Returns the current texture index of the specified prop on the ped.

## Parameters

* **ped**: The ped handle.
* **componentId**: The prop id to get the texture index from. Refer to [SET_PED_PROP_INDEX](#_0x93376B65A266EB5F).

## Return value

The texture index of the given prop.

## Examples

```lua
local textureIndex = GetPedPropTextureIndex(PlayerPedId(), 0)
```

```js
const textureIndex = GetPedPropTextureIndex(PlayerPedId(), 0);
```

```cs
int textureIndex = GetPedPropTextureIndex(PlayerPedId(), 0);
```
