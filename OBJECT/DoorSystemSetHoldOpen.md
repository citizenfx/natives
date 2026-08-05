---
ns: OBJECT
aliases: ["0xD9B71952F78A2640"]
---

## DOOR_SYSTEM_SET_HOLD_OPEN

```c
// 0xD9B71952F78A2640 0xECE58AE0
void DOOR_SYSTEM_SET_HOLD_OPEN(Hash doorHash, BOOL toggle);
```

Includes networking check: ownership vs. or the door itself **isn't** networked.

## Parameters

* **doorHash**: Door system identifier
* **toggle**: 
