---
ns: HUD
aliases: ["0x577599CCED639CA2"]
---

## SET_ALLOW_COMMA_ON_TEXT_INPUT

```c
// 0x577599CCED639CA2
void SET_ALLOW_COMMA_ON_TEXT_INPUT(cs_type(Any) BOOL allow);
```

**NOTE:** This must be called before you open the text input box.

## Parameters

* **allow**: Toggles if the comma can be used in conjuction with the `filename` text input box type.
