---
ns: CUTSCENE
aliases: ["0x4C61C75BEE8184C2"]
---

## SET_CUTSCENE_ENTITY_STREAMING_FLAGS

```c
// 0x4C61C75BEE8184C2 0x47DB08A9
void SET_CUTSCENE_ENTITY_STREAMING_FLAGS(char* cutsceneEntName, int p1, int p2);
```

Only used in networked environment with MP cutscenes

## Parameters

* **cutsceneEntName**: MP_1, MP_2, etc
* **p1**: Always 0 in R* scripts
* **p2**: Always 1 in R* scripts
