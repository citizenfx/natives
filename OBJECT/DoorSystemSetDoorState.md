---
ns: OBJECT
aliases: ["0x6BAB9442830C7F53","_SET_DOOR_ACCELERATION_LIMIT"]
---

## DOOR_SYSTEM_SET_DOOR_STATE

```c
// 0x6BAB9442830C7F53 0xDF83DB47
void DOOR_SYSTEM_SET_DOOR_STATE(Hash doorHash, int state, BOOL requestDoor, BOOL forceUpdate);
```

Lockstates not applied and CNetObjDoor's not created until [DOOR_SYSTEM_GET_IS_PHYSICS_LOADED](#_0xDF97CDD4FC08FD34) returns true.

### Door lock states: (v323)

* **0**: UNLOCKED
* **1**: LOCKED
* **2**: DOORSTATE_FORCE_LOCKED_UNTIL_OUT_OF_AREA
* **3**: DOORSTATE_FORCE_UNLOCKED_THIS_FRAME
* **4**: DOORSTATE_FORCE_LOCKED_THIS_FRAME
* **5**: DOORSTATE_FORCE_OPEN_THIS_FRAME
* **6**: DOORSTATE_FORCE_CLOSED_THIS_FRAME

## Parameters

* **doorHash**: The door system hash of the door, e.g. from [DOOR_SYSTEM_FIND_EXISTING_DOOR](#_0x589F80B325CC82C5).
* **state**: The door state to set (see the door lock states above).
* **requestDoor**: On true, and when door system is configured to, i.e., "persists w/o netobj", generate a CRequestDoorEvent.
* **forceUpdate**: On true, forces an update on the door system (same path as netObjDoor_applyDoorStuff).

## Examples

```lua
-- Unlock a door (state 0) using its door system hash.
-- Get the hash with DoorSystemFindExistingDoor.
local doorHash = 0x6B918EA1
DoorSystemSetDoorState(doorHash, 0, false, true)
```

```js
// Unlock a door (state 0) using its door system hash.
// Get the hash with DoorSystemFindExistingDoor.
const doorHash = 0x6B918EA1;
DoorSystemSetDoorState(doorHash, 0, false, true);
```

```cs
// Unlock a door (state 0) using its door system hash.
// Get the hash with DoorSystemFindExistingDoor.
uint doorHash = 0x6B918EA1;
DoorSystemSetDoorState(doorHash, 0, false, true);
```
