---
ns: GRAPHICS
---

## DOES_PARTICLE_FX_LOOPED_EXIST

```c
// 0x74AFEF0D2E1E409B 0xCBF91D2A
BOOL DOES_PARTICLE_FX_LOOPED_EXIST(int ptfxHandle);
```

Checks whether a looped particle effect created with [START_PARTICLE_FX_LOOPED_AT_COORD](#_0xE184F4F0DC5910E7) is still active. Use this to guard calls to [STOP_PARTICLE_FX_LOOPED](#_0x8F75998877616996) so you don't stop an invalid or already-finished effect.

## Parameters

* **ptfxHandle**: The particle effect handle returned when the effect was started.

## Return value

Returns `true` if the particle effect with the given handle still exists, otherwise `false`.

## Examples

```lua
local handle = StartParticleFxLoopedAtCoord("scr_apa_jacuzzi_wade", 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 1.0, false, false, false, false)
if DoesParticleFxLoopedExist(handle) then
    StopParticleFxLooped(handle, false)
end
```

```js
const handle = StartParticleFxLoopedAtCoord("scr_apa_jacuzzi_wade", 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 1.0, false, false, false, false);
if (DoesParticleFxLoopedExist(handle)) {
    StopParticleFxLooped(handle, false);
}
```

```cs
int handle = StartParticleFxLoopedAtCoord("scr_apa_jacuzzi_wade", 0.0f, 0.0f, 0.0f, 0.0f, 0.0f, 0.0f, 1.0f, false, false, false, false);
if (DoesParticleFxLoopedExist(handle))
{
    StopParticleFxLooped(handle, false);
}
```
