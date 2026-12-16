---
ns: ENTITY
---

## GET_ENTITY_MATRIX

```c
// 0xECB2FC7235A7D137 0xEB9EB001
void GET_ENTITY_MATRIX(Entity entity, Vector3* forwardVector, Vector3* rightVector, Vector3* upVector, Vector3* position);
```

Gets the entity's rotation basis and world position. The first three outputs describe the entity's forward, right and up directions in world space, while `position` is the entity's origin.

## Parameters

* **entity**: The entity to get the matrix from.
* **forwardVector**: A pointer to a `Vector3` that will be filled with the entity's forward direction.
* **rightVector**: A pointer to a `Vector3` that will be filled with the entity's right direction.
* **upVector**: A pointer to a `Vector3` that will be filled with the entity's up direction.
* **position**: A pointer to a `Vector3` that will be filled with the entity's world-space position.

## Examples

```lua
local forwardVector, rightVector, upVector, position = GetEntityMatrix(PlayerPedId())
print(position)
```

```js
const [forwardVector, rightVector, upVector, position] = GetEntityMatrix(PlayerPedId());
console.log(position[0], position[1], position[2]);
```

```cs
GetEntityMatrix(PlayerPedId(), out Vector3 forwardVector, out Vector3 rightVector, out Vector3 upVector, out Vector3 position);
Debug.WriteLine(position);
```
