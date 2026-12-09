---
ns: OBJECT
aliases: ["0x160AA1B32F6139B8"]
---

## DOOR_SYSTEM_GET_DOOR_STATE

```c
// 0x160AA1B32F6139B8 0xD42A41C2
int DOOR_SYSTEM_GET_DOOR_STATE(Hash doorHash);
```

Returns the current state of a door-system door. See [DOOR_SYSTEM_SET_DOOR_STATE](#_0x6BAB9442830C7F53) for the meaning of each state value.

## Parameters

* **doorHash**: The door system identifier.

## Return value

The door's current state.

## Examples

```lua
local doorHash = 1804701345
local state = DoorSystemGetDoorState(doorHash)
```

```js
const doorHash = 1804701345;
const state = DoorSystemGetDoorState(doorHash);
```

```cs
int doorHash = 1804701345;
int state = DoorSystemGetDoorState(doorHash);
```
