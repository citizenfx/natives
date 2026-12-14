---
ns: PAD
---

## IS_DISABLED_CONTROL_JUST_RELEASED

```c
// 0x305C8DCD79DA8B0F 0xD6A679E1
BOOL IS_DISABLED_CONTROL_JUST_RELEASED(int padIndex, int control);
```

Returns whether the specified control was newly released since the last check, even when the control action has been disabled with [`DISABLE_CONTROL_ACTION`](#_0xFE99B66D079CF6BC). Unlike [`IS_CONTROL_JUST_RELEASED`](#_0x50F940259D3841E6), this reports the raw input state regardless of the control's disabled flag.

## Parameters

* **padIndex**: The control system instance to use. See [`ENABLE_ALL_CONTROL_ACTIONS`](#_0xA5FFE9B05F199DE7).
* **control**: The [control ID](https://docs.fivem.net/docs/game-references/controls/#controls) to check.

## Return value

True if the control was recently released, false otherwise.

## Examples

```lua
local released = IsDisabledControlJustReleased(0, 32) -- INPUT_MOVE_UP
```

```js
const released = IsDisabledControlJustReleased(0, 32); // INPUT_MOVE_UP
```

```cs
bool released = IsDisabledControlJustReleased(0, 32); // INPUT_MOVE_UP
```
