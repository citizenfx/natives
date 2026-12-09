---
ns: FILES
aliases: ["0x341DE7ED1D2A1BFD"]
---

## DOES_SHOP_PED_APPAREL_HAVE_RESTRICTION_TAG

```c
// 0x341DE7ED1D2A1BFD 0x8E2C7FD5
BOOL DOES_SHOP_PED_APPAREL_HAVE_RESTRICTION_TAG(Hash componentHash, Hash restrictionTagHash, int componentId);
```

Returns whether the specified shop apparel item has the given restriction tag. Restriction tags encode constraints on the item, such as `over_jacket`.

## Parameters

* **componentHash**: The hash name of the apparel item to check, as returned by [GET_HASH_NAME_FOR_COMPONENT](#_0x0368B3A838070348) (for components) or [GET_HASH_NAME_FOR_PROP](#_0x5D6160275CAEC8DD) (for props).
* **restrictionTagHash**: The restriction tag to test for (e.g. `over_jacket`).
* **componentId**: The component ID of the apparel item.

## Return value

`true` if the apparel item has the specified restriction tag.

## Examples

```lua
local ped = PlayerPedId()
local componentHash = GetHashNameForComponent(ped, 8, GetPedDrawableVariation(ped, 8), GetPedTextureVariation(ped, 8))
local hasTag = DoesShopPedApparelHaveRestrictionTag(componentHash, GetHashKey("over_jacket"), 8)
```

```js
const ped = PlayerPedId();
const componentHash = GetHashNameForComponent(ped, 8, GetPedDrawableVariation(ped, 8), GetPedTextureVariation(ped, 8));
const hasTag = DoesShopPedApparelHaveRestrictionTag(componentHash, GetHashKey("over_jacket"), 8);
```

```cs
int ped = PlayerPedId();
int componentHash = GetHashNameForComponent(ped, 8, GetPedDrawableVariation(ped, 8), GetPedTextureVariation(ped, 8));
bool hasTag = DoesShopPedApparelHaveRestrictionTag(componentHash, GetHashKey("over_jacket"), 8);
```
