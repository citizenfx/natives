---
ns: PAD
---

## IS_DISABLED_CONTROL_JUST_PRESSED

```c
// 0x91AEF906BCA88877 0xEE6ABD32
BOOL IS_DISABLED_CONTROL_JUST_PRESSED(int padIndex, int control);
```

Returns whether the specified control was newly pressed since the last check, even when the control action has been disabled with [`DISABLE_CONTROL_ACTION`](#_0xFE99B66D079CF6BC). Unlike [`IS_CONTROL_JUST_PRESSED`](#_0x580417101DDB492F), this reports the raw input state regardless of the control's disabled flag.

## Parameters

* **padIndex**: The control system instance to use. See [`ENABLE_ALL_CONTROL_ACTIONS`](#_0xA5FFE9B05F199DE7).
* **control**: The [control ID](https://docs.fivem.net/docs/game-references/controls/#controls) to check.

## Return value

True if the control was recently pressed, false otherwise.

## Examples

```lua
local pressed = IsDisabledControlJustPressed(0, 32) -- INPUT_MOVE_UP
```

```js
const pressed = IsDisabledControlJustPressed(0, 32); // INPUT_MOVE_UP
```

```cs
bool pressed = IsDisabledControlJustPressed(0, 32); // INPUT_MOVE_UP
```
