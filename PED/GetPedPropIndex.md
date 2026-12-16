---
ns: PED
---

## GET_PED_PROP_INDEX

```c
// 0x898CC20EA75BACD8 0x746DDAC0
int GET_PED_PROP_INDEX(Ped ped, int componentId);
```

Returns the drawable index of the prop currently set in the specified prop slot on a ped. Props are worn accessories such as hats, glasses, earrings, watches and bracelets. Use [SET_PED_PROP_INDEX](#_0x93376B65A266EB5F) to set a prop and [GET_PED_PROP_TEXTURE_INDEX](#_0xE131A28626F81AB2) to get the matching texture index.

## Parameters

* **ped**: The ped handle.
* **componentId**: The prop slot to query. 0 is hats, 1 is glasses, 2 is ears, 6 is watches and 7 is bracelets. Refer to [SET_PED_PROP_INDEX](#_0x93376B65A266EB5F) for the full list of slots.

## Return value

The drawable index of the prop in the given slot, or -1 if no prop is set in that slot.

## Examples

```lua
-- Get the drawable index of the player's hat (prop slot 0).
local hatIndex = GetPedPropIndex(PlayerPedId(), 0)
print("Hat index: " .. hatIndex)
```

```js
// Get the drawable index of the player's hat (prop slot 0).
const hatIndex = GetPedPropIndex(PlayerPedId(), 0);
console.log(`Hat index: ${hatIndex}`);
```

```cs
// Get the drawable index of the player's hat (prop slot 0).
int hatIndex = GetPedPropIndex(PlayerPedId(), 0);
Debug.WriteLine($"Hat index: {hatIndex}");
```
