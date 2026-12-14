---
ns: PAD
---

## GET_DISABLED_CONTROL_NORMAL

```c
// 0x11E65974A982637C 0x66FF4FAA
float GET_DISABLED_CONTROL_NORMAL(int padIndex, int control);
```

Returns the normalized value of the specified control, in the range -1.0 to 1.0, even when the control action has been disabled with [`DISABLE_CONTROL_ACTION`](#_0xFE99B66D079CF6BC). Unlike [`GET_CONTROL_NORMAL`](#_0xEC3C9B8D5327B563), this reports the raw input value regardless of the control's disabled flag.

## Parameters

* **padIndex**: The control system instance to use. See [`ENABLE_ALL_CONTROL_ACTIONS`](#_0xA5FFE9B05F199DE7).
* **control**: The [control ID](https://docs.fivem.net/docs/game-references/controls/#controls) to check.

## Return value

A float between -1.0 and 1.0 representing the control's current input value.

## Examples

```lua
local steering = GetDisabledControlNormal(0, 30) -- INPUT_MOVE_LR
```

```js
const steering = GetDisabledControlNormal(0, 30); // INPUT_MOVE_LR
```

```cs
float steering = GetDisabledControlNormal(0, 30); // INPUT_MOVE_LR
```
