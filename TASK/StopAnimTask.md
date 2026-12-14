---
ns: TASK
---

## STOP_ANIM_TASK

```c
// 0x97FF36A1D40EA00A 0x2B520A57
void STOP_ANIM_TASK(Ped ped, char* animDictionary, char* animationName, float animExitSpeed);
```

Stops the animation matching the given dictionary and animation name if the ped is currently playing it. Check with [IS_ENTITY_PLAYING_ANIM](#_0x1F0B79228E461EC9) before calling, or the stop may have no effect. To remove all of a ped's tasks instead, use [CLEAR_PED_TASKS](#_0xE1EF3C1216AFF2CD).

[Animations list](https://alexguirre.github.io/animations-list/)

## Parameters

* **ped**: The ped whose animation to stop.
* **animDictionary**: The animation dictionary containing the animation.
* **animationName**: The name of the animation to stop.
* **animExitSpeed**: The speed at which the animation blends out, usually a negative value such as -8.0. Values with a larger magnitude blend out faster; -1000.0 stops the animation almost instantly.

## Examples

```lua
local dict = "missheist_agency3ashield_face"
local anim = "Shield_Face_Player1"
if IsEntityPlayingAnim(PlayerPedId(), dict, anim, 3) then
    StopAnimTask(PlayerPedId(), dict, anim, -8.0)
end
```

```js
const dict = "missheist_agency3ashield_face";
const anim = "Shield_Face_Player1";
if (IsEntityPlayingAnim(PlayerPedId(), dict, anim, 3)) {
    StopAnimTask(PlayerPedId(), dict, anim, -8.0);
}
```

```cs
string dict = "missheist_agency3ashield_face";
string anim = "Shield_Face_Player1";
if (IsEntityPlayingAnim(PlayerPedId(), dict, anim, 3))
{
    StopAnimTask(PlayerPedId(), dict, anim, -8.0f);
}
```
