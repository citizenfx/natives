---
ns: PED
---

## ADD_RELATIONSHIP_GROUP

```c
// 0xF372BC22FCB88606 0x8B635546
Any ADD_RELATIONSHIP_GROUP(char* name, Hash* groupHash);
```

Creates a new relationship group with the given name and writes its hash to `groupHash`. Assign the resulting hash to peds with [SET_PED_RELATIONSHIP_GROUP_HASH](#_0xC80A74AC829DDD92), and configure how the group relates to other groups with [SET_RELATIONSHIP_BETWEEN_GROUPS](#_0xBF25EB89375A37AD).

## Parameters

* **name**: The name of the relationship group.
* **groupHash**: A pointer that receives the hash of the newly created relationship group.

## Return value

The return value is unused; the created group's hash is written to `groupHash`.

## Examples

```lua
local _, groupHash = AddRelationshipGroup("myGroup")
SetPedRelationshipGroupHash(PlayerPedId(), groupHash)
SetRelationshipBetweenGroups(5, groupHash, GetHashKey("player"))
```

```js
const [, groupHash] = AddRelationshipGroup("myGroup");
SetPedRelationshipGroupHash(PlayerPedId(), groupHash);
SetRelationshipBetweenGroups(5, groupHash, GetHashKey("player"));
```

```cs
int groupHash = 0;
AddRelationshipGroup("myGroup", ref groupHash);
SetPedRelationshipGroupHash(PlayerPedId(), groupHash);
SetRelationshipBetweenGroups(5, groupHash, GetHashKey("player"));
```
