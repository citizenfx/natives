---
ns: INTERIOR
aliases: ["_SET_INTERIOR_PROP_COLOR"]
---

## _SET_INTERIOR_ENTITY_SET_COLOR

```c
// 0xC1F1920BAF281317
void _SET_INTERIOR_ENTITY_SET_COLOR(int interior, char* entitySetName, int color);
```

Sets the tint index (color variation) of the props in an interior entity set. Call [REFRESH_INTERIOR](#_0x41F37C3427C75AE0) afterwards to apply the change.

## Parameters

* **interior**: The interior to modify, as returned by [GET_INTERIOR_AT_COORDS](#_0xB0F7F8663821D9C3).
* **entitySetName**: The name of the entity set whose props to recolor.
* **color**: The tint index to apply to the entity set's props.

## Examples

```lua
local interiorId = GetInteriorAtCoords(974.95, -3000.09, -35.0)
if interiorId ~= 0 then
    ActivateInteriorEntitySet(interiorId, "Basic_style_set")
    SetInteriorEntitySetColor(interiorId, "Basic_style_set", 8)
    RefreshInterior(interiorId)
end
```

```js
const interiorId = GetInteriorAtCoords(974.95, -3000.09, -35.0);
if (interiorId !== 0) {
    ActivateInteriorEntitySet(interiorId, "Basic_style_set");
    SetInteriorEntitySetColor(interiorId, "Basic_style_set", 8);
    RefreshInterior(interiorId);
}
```

```cs
int interiorId = GetInteriorAtCoords(974.95f, -3000.09f, -35.0f);
if (interiorId != 0)
{
    ActivateInteriorEntitySet(interiorId, "Basic_style_set");
    SetInteriorEntitySetColor(interiorId, "Basic_style_set", 8);
    RefreshInterior(interiorId);
}
```
