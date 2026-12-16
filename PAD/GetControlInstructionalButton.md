---
ns: PAD
aliases: ["0x0499D7B09FC9B407"]
---

## GET_CONTROL_INSTRUCTIONAL_BUTTON

```c
// 0x0499D7B09FC9B407 0x3551727A
char* GET_CONTROL_INSTRUCTIONAL_BUTTON(int padIndex, int control, cs_type(Player) BOOL p2);
```

Returns the instructional-button string for a control, as consumed by the `instructional_buttons` scaleform. The string carries the button's texture/dictionary information for the currently active input device, so the same control returns a different value depending on whether keyboard and mouse or a gamepad is in use.

## Parameters

* **padIndex**: The control system instance to use. See [`ENABLE_ALL_CONTROL_ACTIONS`](#_0xA5FFE9B05F199DE7).
* **control**: The control input to get the button for, e.g. `201` (`INPUT_FRONTEND_ACCEPT`), `202` (`INPUT_FRONTEND_CANCEL`) or `51` (`INPUT_CONTEXT`).
* **p2**: Unused. Pass `true`.

## Return value

A string with the instructional-button texture/dictionary information for the control.

## Examples

```lua
local button = GetControlInstructionalButton(2, 201, true) -- INPUT_FRONTEND_ACCEPT
print(button)
```

```js
const button = GetControlInstructionalButton(2, 201, true); // INPUT_FRONTEND_ACCEPT
console.log(button);
```

```cs
string button = GetControlInstructionalButton(2, 201, true); // INPUT_FRONTEND_ACCEPT
Debug.WriteLine(button);
```
