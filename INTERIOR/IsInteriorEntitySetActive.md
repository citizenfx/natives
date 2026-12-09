---
ns: INTERIOR
aliases: ["0x35F7DD45E8C0A16D","_IS_INTERIOR_PROP_ENABLED"]
---

## IS_INTERIOR_ENTITY_SET_ACTIVE

```c
// 0x35F7DD45E8C0A16D 0x39A3CC6F
BOOL IS_INTERIOR_ENTITY_SET_ACTIVE(int interior, char* entitySetName);
```

Returns whether the specified entity set is currently active in the given interior. Entity sets are activated and deactivated with [ACTIVATE_INTERIOR_ENTITY_SET](#_0x55E86AF2712B36A1) and [DEACTIVATE_INTERIOR_ENTITY_SET](#_0x420BD37289EEE162).

## Parameters

* **interior**: The interior ID.
* **entitySetName**: The name of the entity set.

## Return value

`true` if the entity set is active in the interior.

## Examples

```lua
local interiorId = GetInteriorAtCoordsWithType(-59.79, -1098.78, 27.26, "v_carshowroom")
local isActive = IsInteriorEntitySetActive(interiorId, "csr_beforeMission")
```

```js
const interiorId = GetInteriorAtCoordsWithType(-59.79, -1098.78, 27.26, "v_carshowroom");
const isActive = IsInteriorEntitySetActive(interiorId, "csr_beforeMission");
```

```cs
int interiorId = GetInteriorAtCoordsWithType(-59.79f, -1098.78f, 27.26f, "v_carshowroom");
bool isActive = IsInteriorEntitySetActive(interiorId, "csr_beforeMission");
```
