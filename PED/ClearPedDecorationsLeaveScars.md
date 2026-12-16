---
ns: PED
aliases: ["0xE3B27E70CEAB9F0C","_CLEAR_PED_FACIAL_DECORATIONS"]
---

## CLEAR_PED_DECORATIONS_LEAVE_SCARS

```c
// 0xE3B27E70CEAB9F0C 0xEFD58EB9
void CLEAR_PED_DECORATIONS_LEAVE_SCARS(Ped ped);
```

Clears the decorations on the specified ped while leaving any scars intact. Decorations are the tattoos and similar cosmetics applied with [ADD_PED_DECORATION_FROM_HASHES](#_0x5F5D1665E352A839). To clear decorations including scars, use [CLEAR_PED_DECORATIONS](#_0x0E5173C163976E38).

## Parameters

* **ped**: The ped whose decorations to clear.

## Examples

```lua
ClearPedDecorationsLeaveScars(PlayerPedId())
```

```js
ClearPedDecorationsLeaveScars(PlayerPedId());
```

```cs
ClearPedDecorationsLeaveScars(PlayerPedId());
```
