---
ns: INTERIOR
aliases: ["0x55E86AF2712B36A1","_ENABLE_INTERIOR_PROP"]
---

## ACTIVATE_INTERIOR_ENTITY_SET

```c
// 0x55E86AF2712B36A1 0xC80A5DDF
void ACTIVATE_INTERIOR_ENTITY_SET(int interior, char* entitySetName);
```

Enables a named entity set inside an interior, showing the props that belong to it. Entity sets are named groups of props defined in the interior's model (for example `"office_chairs"` or `"Room_Blocker"`). Call [REFRESH_INTERIOR](#_0x41F37C3427C75AE0) afterwards to apply the change.

## Parameters

* **interior**: The interior to modify, as returned by [GET_INTERIOR_AT_COORDS](#_0xB0F7F8663821D9C3).
* **entitySetName**: The name of the entity set to enable.

## Examples

```lua
local interiorId = GetInteriorAtCoords(-812.19, 179.97, 71.16)
if interiorId ~= 0 then
    ActivateInteriorEntitySet(interiorId, "V_Michael_bed_Messy")
    RefreshInterior(interiorId)
end
```

```js
const interiorId = GetInteriorAtCoords(-812.19, 179.97, 71.16);
if (interiorId !== 0) {
    ActivateInteriorEntitySet(interiorId, "V_Michael_bed_Messy");
    RefreshInterior(interiorId);
}
```

```cs
int interiorId = GetInteriorAtCoords(-812.19f, 179.97f, 71.16f);
if (interiorId != 0)
{
    ActivateInteriorEntitySet(interiorId, "V_Michael_bed_Messy");
    RefreshInterior(interiorId);
}
```
