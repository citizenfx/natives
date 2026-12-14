---
ns: PED
---

## CLEAR_PED_DECORATIONS

```c
// 0x0E5173C163976E38 0xD4496BF3
void CLEAR_PED_DECORATIONS(Ped ped);
```

Removes all decorations (tattoos) from the specified ped. To clear decorations while keeping scars, use [CLEAR_PED_DECORATIONS_LEAVE_SCARS](#_0xE3B27E70CEAB9F0C) instead.

## Parameters

* **ped**: The ped to clear decorations from.

## Examples

```lua
ClearPedDecorations(PlayerPedId())
```

```js
ClearPedDecorations(PlayerPedId());
```

```cs
ClearPedDecorations(PlayerPedId());
```
