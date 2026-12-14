---
ns: INTERIOR
aliases: ["0x420BD37289EEE162","_DISABLE_INTERIOR_PROP"]
---

## DEACTIVATE_INTERIOR_ENTITY_SET

```c
// 0x420BD37289EEE162 0xDBA768A1
void DEACTIVATE_INTERIOR_ENTITY_SET(int interior, char* entitySetName);
```

Disables a named entity set inside an interior, hiding the props that belong to it. Call [REFRESH_INTERIOR](#_0x41F37C3427C75AE0) afterwards to apply the change.

## Parameters

* **interior**: The interior to modify, as returned by [GET_INTERIOR_AT_COORDS](#_0xB0F7F8663821D9C3).
* **entitySetName**: The name of the entity set to disable.

## Examples

```lua
local interiorId = GetInteriorAtCoords(-812.19, 179.97, 71.16)
if interiorId ~= 0 then
    DeactivateInteriorEntitySet(interiorId, "V_Michael_bed_Messy")
    RefreshInterior(interiorId)
end
```

```js
const interiorId = GetInteriorAtCoords(-812.19, 179.97, 71.16);
if (interiorId !== 0) {
    DeactivateInteriorEntitySet(interiorId, "V_Michael_bed_Messy");
    RefreshInterior(interiorId);
}
```

```cs
int interiorId = GetInteriorAtCoords(-812.19f, 179.97f, 71.16f);
if (interiorId != 0)
{
    DeactivateInteriorEntitySet(interiorId, "V_Michael_bed_Messy");
    RefreshInterior(interiorId);
}
```
