---
ns: PED
---

## SET_PED_MOVEMENT_CLIPSET

```c
// 0xAF8A94EDE7712BEF 0xA817CDEB
void SET_PED_MOVEMENT_CLIPSET(Ped ped, char* clipSet, float transitionSpeed);
```

Applies a movement clip set to the specified ped, changing how the ped walks, runs, and otherwise moves. Request the clip set first with [REQUEST_CLIP_SET](#_0xD2A71E1A77418A49) and wait for it to load with [HAS_CLIP_SET_LOADED](#_0x318234F4F3738AF3) before applying it. Reset to the default movement with [RESET_PED_MOVEMENT_CLIPSET](#_0xAA74EC0CB0AAEA2C).

Common clip sets include:

```c
"move_m@drunk@verydrunk"
"move_ped_crouched"
"move_injured_generic"
"move_m@fire"
"MOVE_M@BAIL_BOND_TAZERED"
"ANIM_GROUP_MOVE_BALLISTIC"
```

To change how the ped holds weapons while moving, use [SET_PED_WEAPON_MOVEMENT_CLIPSET](#_0x2622E35B77D3ACA2); to change strafing movement, use [SET_PED_STRAFE_CLIPSET](#_0x29A28F3F8CF6D854).

## Parameters

* **ped**: The ped to apply the movement clip set to.
* **clipSet**: The name of the movement clip set to apply.
* **transitionSpeed**: The speed used to blend into the new movement. Higher values blend faster; `0.25` is commonly used.

## Examples

```lua
local clipSet = "move_ped_crouched"
RequestClipSet(clipSet)
while not HasClipSetLoaded(clipSet) do
    Wait(0)
end
SetPedMovementClipset(PlayerPedId(), clipSet, 0.25)
```

```js
const clipSet = "move_ped_crouched";
RequestClipSet(clipSet);
while (!HasClipSetLoaded(clipSet)) {
    await Delay(0);
}
SetPedMovementClipset(PlayerPedId(), clipSet, 0.25);
```

```cs
string clipSet = "move_ped_crouched";
RequestClipSet(clipSet);
while (!HasClipSetLoaded(clipSet))
{
    await BaseScript.Delay(0);
}
SetPedMovementClipset(PlayerPedId(), clipSet, 0.25f);
```
