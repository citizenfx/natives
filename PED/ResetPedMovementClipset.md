---
ns: PED
---

## RESET_PED_MOVEMENT_CLIPSET

```c
// 0xAA74EC0CB0AAEA2C 0xB83CEE93
void RESET_PED_MOVEMENT_CLIPSET(Ped ped, float transitionSpeed);
```

Resets the ped's movement clipset back to the default, blending over the specified time. Use this after [SET_PED_MOVEMENT_CLIPSET](#_0xAF8A94EDE7712BEF) to restore normal movement.

## Parameters

* **ped**: The ped to reset the movement clipset of.
* **transitionSpeed**: The time in seconds it takes to blend back to the default movement clipset.

## Examples

```lua
ResetPedMovementClipset(PlayerPedId(), 0.25)
```

```js
ResetPedMovementClipset(PlayerPedId(), 0.25);
```

```cs
ResetPedMovementClipset(PlayerPedId(), 0.25f);
```
