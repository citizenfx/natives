---
ns: OBJECT
aliases: ["0x9BA001CB45CBF627"]
---

## DOOR_SYSTEM_SET_AUTOMATIC_DISTANCE

```c
// 0x9BA001CB45CBF627 0x47531446
void DOOR_SYSTEM_SET_AUTOMATIC_DISTANCE(Hash doorHash, float distance, BOOL requestDoor, BOOL forceUpdate);
```

Sets the distance at which a door-system door opens automatically.

## Parameters

* **doorHash**: Door system identifier
* **distance**: The distance, in meters, at which the door opens automatically.
* **requestDoor**: Whether to request the door, as in [DOOR_SYSTEM_SET_DOOR_STATE](#_0x6BAB9442830C7F53).
* **forceUpdate**: On true invokes [DOOR_SYSTEM_SET_DOOR_STATE](#_0x6BAB9442830C7F53); otherwise requestDoor is unused.

## Examples

```lua
DoorSystemSetAutomaticDistance(doorHash, 6.5, false, false)
```

```js
DoorSystemSetAutomaticDistance(doorHash, 6.5, false, false);
```

```cs
DoorSystemSetAutomaticDistance(doorHash, 6.5f, false, false);
```
