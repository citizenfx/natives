---
ns: PAD
---

## IS_DISABLED_CONTROL_PRESSED

```c
// 0xE2587F8CBBD87B1D 0x32A93544
BOOL IS_DISABLED_CONTROL_PRESSED(int padIndex, int control);
```

Returns whether the specified control is currently held down, even when the control action has been disabled with [`DISABLE_CONTROL_ACTION`](#_0xFE99B66D079CF6BC). Unlike [`IS_CONTROL_PRESSED`](#_0xF3A21BCD95725A4A), this reports the raw input state regardless of the control's disabled flag.

## Parameters

* **padIndex**: The control system instance to use. See [`ENABLE_ALL_CONTROL_ACTIONS`](#_0xA5FFE9B05F199DE7).
* **control**: The [control ID](https://docs.fivem.net/docs/game-references/controls/#controls) to check.

## Return value

True if the control is currently held down, false otherwise.

## Examples

```lua
local pressed = IsDisabledControlPressed(0, 32) -- INPUT_MOVE_UP
```

```js
const pressed = IsDisabledControlPressed(0, 32); // INPUT_MOVE_UP
```

```cs
bool pressed = IsDisabledControlPressed(0, 32); // INPUT_MOVE_UP
```
