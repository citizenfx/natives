---
ns: PED
---

## SET_RELATIONSHIP_BETWEEN_GROUPS

```c
// 0xBF25EB89375A37AD 0xD4A215BA
void SET_RELATIONSHIP_BETWEEN_GROUPS(int relationship, Hash group1, Hash group2);
```

Sets how peds in `group1` feel about peds in `group2`. The relationship is directional, so to make two groups mutually friendly or hostile, call this twice with the group arguments swapped. Groups are relationship group hashes, either from [ADD_RELATIONSHIP_GROUP](#_0xF372BC22FCB88606) or built-in groups such as `player`.

### Relationship types

- `0`: Companion
- `1`: Respect
- `2`: Like
- `3`: Neutral
- `4`: Dislike
- `5`: Hate
- `255`: Pedestrians

## Parameters

* **relationship**: The relationship type (see Relationship types).
* **group1**: The hash of the first relationship group.
* **group2**: The hash of the second relationship group.

## Examples

```lua
local _, groupHash = AddRelationshipGroup("myGroup")
SetRelationshipBetweenGroups(5, groupHash, GetHashKey("player"))
SetRelationshipBetweenGroups(5, GetHashKey("player"), groupHash)
```

```js
const [, groupHash] = AddRelationshipGroup("myGroup");
SetRelationshipBetweenGroups(5, groupHash, GetHashKey("player"));
SetRelationshipBetweenGroups(5, GetHashKey("player"), groupHash);
```

```cs
int groupHash = 0;
AddRelationshipGroup("myGroup", ref groupHash);
int playerGroup = GetHashKey("player");
SetRelationshipBetweenGroups(5, groupHash, playerGroup);
SetRelationshipBetweenGroups(5, playerGroup, groupHash);
```
