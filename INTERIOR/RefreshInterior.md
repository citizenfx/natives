---
ns: INTERIOR
---

## REFRESH_INTERIOR

```c
// 0x41F37C3427C75AE0 0x9A29ACE6
void REFRESH_INTERIOR(int interiorID);
```

Refreshes the interior so changes to its entity sets are applied. Call this after [ACTIVATE_INTERIOR_ENTITY_SET](#_0x55E86AF2712B36A1), [DEACTIVATE_INTERIOR_ENTITY_SET](#_0x420BD37289EEE162), or [_SET_INTERIOR_ENTITY_SET_COLOR](#_0xC1F1920BAF281317) to make the interior re-render with the new state.

## Parameters

* **interiorID**: The interior to refresh, as returned by [GET_INTERIOR_AT_COORDS](#_0xB0F7F8663821D9C3).

## Examples

```lua
local interiorId = GetInteriorAtCoords(-812.19, 179.97, 71.16)
if interiorId ~= 0 then
    ActivateInteriorEntitySet(interiorId, "V_Michael_bed_tidy")
    RefreshInterior(interiorId) -- makes the change visible immediately
end
```

```js
const interiorId = GetInteriorAtCoords(-812.19, 179.97, 71.16);
if (interiorId !== 0) {
    ActivateInteriorEntitySet(interiorId, "V_Michael_bed_tidy");
    RefreshInterior(interiorId); // makes the change visible immediately
}
```

```cs
int interiorId = GetInteriorAtCoords(-812.19f, 179.97f, 71.16f);
if (interiorId != 0)
{
    ActivateInteriorEntitySet(interiorId, "V_Michael_bed_tidy");
    RefreshInterior(interiorId); // makes the change visible immediately
}
```
