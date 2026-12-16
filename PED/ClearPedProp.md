---
ns: PED
---

## CLEAR_PED_PROP

```c
// 0x0943E5B8E078E76E 0x2D23D743
void CLEAR_PED_PROP(Ped ped, int propId);
```

Removes the specified prop from the ped, clearing that prop slot.

## Parameters

* **ped**: The ped handle.
* **propId**: The prop id you want to clear from the ped. Refer to [SET_PED_PROP_INDEX](#_0x93376B65A266EB5F).

## Examples

```lua
ClearPedProp(PlayerPedId(), 0)
```

```js
ClearPedProp(PlayerPedId(), 0);
```

```cs
ClearPedProp(PlayerPedId(), 0);
```
