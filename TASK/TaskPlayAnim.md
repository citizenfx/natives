---
ns: TASK
---
## TASK_PLAY_ANIM

```c
// 0xEA47FE3719165B94 0x5AB552C6
void TASK_PLAY_ANIM(Ped ped, char* animDictionary, char* animationName, float blendInSpeed, float blendOutSpeed, int duration, int flag, float playbackRate, BOOL lockX, BOOL lockY, BOOL lockZ);
```

Plays an animation task on the specified ped. The animation dictionary must be loaded first with [REQUEST_ANIM_DICT](#_0xD3BD40951412FEF6) and [HAS_ANIM_DICT_LOADED](#_0xD031A9162D01088C). Stop the animation with [STOP_ANIM_TASK](#_0x97FF36A1D40EA00A).

[Animations list](https://alexguirre.github.io/animations-list/)

### Animation flags

```c
enum eScriptedAnimFlags
{
    AF_LOOPING = 1,
    AF_HOLD_LAST_FRAME = 2,
    AF_REPOSITION_WHEN_FINISHED = 4,
    AF_NOT_INTERRUPTABLE = 8,
    AF_UPPERBODY = 16,
    AF_SECONDARY = 32,
    AF_REORIENT_WHEN_FINISHED = 64,
    AF_ABORT_ON_PED_MOVEMENT = 128,
    AF_ADDITIVE = 256,
    AF_TURN_OFF_COLLISION = 512,
    AF_OVERRIDE_PHYSICS = 1024,
    AF_IGNORE_GRAVITY = 2048,
    AF_EXTRACT_INITIAL_OFFSET = 4096,
    AF_EXIT_AFTER_INTERRUPTED = 8192,
    AF_TAG_SYNC_IN = 16384,
    AF_TAG_SYNC_OUT = 32768,
    AF_TAG_SYNC_CONTINUOUS = 65536,
    AF_FORCE_START = 131072,
    AF_USE_KINEMATIC_PHYSICS = 262144,
    AF_USE_MOVER_EXTRACTION = 524288,
    AF_HIDE_WEAPON = 1048576,
    AF_ENDS_IN_DEAD_POSE = 2097152,
    AF_ACTIVATE_RAGDOLL_ON_COLLISION = 4194304,
    AF_DONT_EXIT_ON_DEATH = 8388608,
    AF_ABORT_ON_WEAPON_DAMAGE = 16777216,
    AF_DISABLE_FORCED_PHYSICS_UPDATE = 33554432,
    AF_PROCESS_ATTACHMENTS_ON_START = 67108864,
    AF_EXPAND_PED_CAPSULE_FROM_SKELETON = 134217728,
    AF_USE_ALTERNATIVE_FP_ANIM = 268435456,
    AF_BLENDOUT_WRT_LAST_FRAME = 536870912,
    AF_USE_FULL_BLENDING = 1073741824
}
```

## Parameters

* **ped**: The ped you want to play the animation.
* **animDictionary**: The animation dictionary.
* **animationName**: The animation name.
* **blendInSpeed**: The speed at which the animation blends in. Lower is slower and higher is faster; 1.0 is normal and 8.0 is almost instant.
* **blendOutSpeed**: The speed at which the animation blends out. Typically a negative value such as -8.0; values with a larger magnitude blend out faster.
* **duration**: The duration of the animation in milliseconds. -1 plays the animation until it is stopped.
* **flag**: The animation flags (see enum).
* **playbackRate**: The playback rate of the animation.
* **lockX**: Locks the ped's position on the X axis while the animation plays. Usually `false`.
* **lockY**: Locks the ped's position on the Y axis while the animation plays. Usually `false`.
* **lockZ**: Locks the ped's position on the Z axis while the animation plays. Usually `false`.

## Examples

```lua
local dict = "mini@strip_club@pole_dance@pole_a_2_stage"
local anim = "pole_a_2_stage"
RequestAnimDict(dict)
while not HasAnimDictLoaded(dict) do
    Citizen.Wait(0)
end
TaskPlayAnim(PlayerPedId(), dict, anim, 8.0, -8.0, -1, 0, 0.0, false, false, false)
```

```js
const dict = "mini@strip_club@pole_dance@pole_a_2_stage";
const anim = "pole_a_2_stage";
RequestAnimDict(dict);
while (!HasAnimDictLoaded(dict)) {
    await Delay(0);
}
TaskPlayAnim(PlayerPedId(), dict, anim, 8.0, -8.0, -1, 0, 0.0, false, false, false);
```

```cs
string dict = "mini@strip_club@pole_dance@pole_a_2_stage";
string anim = "pole_a_2_stage";
RequestAnimDict(dict);
while (!HasAnimDictLoaded(dict))
{
    await Delay(0);
}
TaskPlayAnim(PlayerPedId(), dict, anim, 8.0f, -8.0f, -1, 0, 0.0f, false, false, false);
```
