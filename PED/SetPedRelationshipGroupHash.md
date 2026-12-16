---
ns: PED
---

## SET_PED_RELATIONSHIP_GROUP_HASH

```c
// 0xC80A74AC829DDD92 0x79F8C18C
void SET_PED_RELATIONSHIP_GROUP_HASH(Ped ped, Hash hash);
```

Sets the relationship group of the ped using a group hash. The ped's group is combined with another ped's group to look up the relationship between them, which governs how the two peds behave toward each other (for example hostile or friendly).

The hash is the joaat of a built-in group name such as `PLAYER` or `CIVMALE`, or a hash returned by [ADD_RELATIONSHIP_GROUP](#_0xF372BC22FCB88606) when creating a custom group. See [SET_RELATIONSHIP_BETWEEN_GROUPS](#_0xBF25EB89375A37AD) to configure the relationship between two groups.

## Parameters

* **ped**: The ped whose relationship group is set.
* **hash**: The relationship group hash to assign. Typically the joaat of a built-in group name such as `PLAYER` or `CIVMALE`, or a hash returned by [ADD_RELATIONSHIP_GROUP](#_0xF372BC22FCB88606).

## Examples

```lua
local ped = PlayerPedId()

-- Move the local player's ped into the PLAYER relationship group.
SetPedRelationshipGroupHash(ped, GetHashKey("PLAYER"))
```

```js
const ped = PlayerPedId();

// Move the local player's ped into the PLAYER relationship group.
SetPedRelationshipGroupHash(ped, GetHashKey("PLAYER"));
```

```cs
int ped = PlayerPedId();

// Move the local player's ped into the PLAYER relationship group.
SetPedRelationshipGroupHash(ped, GetHashKey("PLAYER"));
```
