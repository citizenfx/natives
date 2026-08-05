---
ns: HUD
aliases: ["_ADD_TEXT_COMPONENT_STRING3","_ADD_TEXT_COMPONENT_SCALEFORM"]
---

## ADD_TEXT_COMPONENT_SUBSTRING_KEYBOARD_DISPLAY

```c
// 0x5F68520888E69014 0x0829A799
void ADD_TEXT_COMPONENT_SUBSTRING_KEYBOARD_DISPLAY(char* string);
```

Certain characters like `<` will have to be escaped using html entities (e.g. `&lt;`), otherwise the text wont display properly.

## Parameters

* **string**: 
