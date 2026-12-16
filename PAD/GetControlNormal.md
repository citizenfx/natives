---
ns: PAD
---

## GET_CONTROL_NORMAL

```c
// 0xEC3C9B8D5327B563 0x5DE226A5
float GET_CONTROL_NORMAL(int padIndex, int control);
```

Returns the normalized value of the specified control, in the range -1.0 to 1.0. Analog controls such as the movement or look sticks return fractional values in this range.

## Parameters

* **padIndex**: The control system instance to use. See [`ENABLE_ALL_CONTROL_ACTIONS`](#_0xA5FFE9B05F199DE7).
* **control**: The [control ID](https://docs.fivem.net/docs/game-references/controls/#controls) to check.

## Return value

Returns the value of [`GET_CONTROL_VALUE`](#_0xD95E79E8686D2C27) normalized, i.e. a real number value between -1.0 and 1.0

## Examples

```lua
local steering = GetControlNormal(0, 30) -- INPUT_MOVE_LR
```

```js
const steering = GetControlNormal(0, 30); // INPUT_MOVE_LR
```

```cs
float steering = GetControlNormal(0, 30); // INPUT_MOVE_LR
```
