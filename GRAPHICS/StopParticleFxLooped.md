---
ns: GRAPHICS
---

## STOP_PARTICLE_FX_LOOPED

```c
// 0x8F75998877616996 0xD245455B
void STOP_PARTICLE_FX_LOOPED(int ptfxHandle, BOOL p1);
```

Stops a looped particle effect that was started with [START_PARTICLE_FX_LOOPED_AT_COORD](#_0xE184F4F0DC5910E7). Check whether the effect is still active with [DOES_PARTICLE_FX_LOOPED_EXIST](#_0x74AFEF0D2E1E409B) before stopping it.

## Parameters

* **ptfxHandle**: The particle effect handle returned when the effect was started.
* **p1**: Usually `false`, but `true` in some call sites. The exact meaning is unknown.

## Examples

```lua
local handle = StartParticleFxLoopedAtCoord("scr_apa_jacuzzi_wade", 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 1.0, false, false, false, false)
Wait(5000)
if DoesParticleFxLoopedExist(handle) then
    StopParticleFxLooped(handle, false)
end
```

```js
const handle = StartParticleFxLoopedAtCoord("scr_apa_jacuzzi_wade", 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 1.0, false, false, false, false);
await Delay(5000);
if (DoesParticleFxLoopedExist(handle)) {
    StopParticleFxLooped(handle, false);
}
```

```cs
int handle = StartParticleFxLoopedAtCoord("scr_apa_jacuzzi_wade", 0.0f, 0.0f, 0.0f, 0.0f, 0.0f, 0.0f, 1.0f, false, false, false, false);
await BaseScript.Delay(5000);
if (DoesParticleFxLoopedExist(handle))
{
    StopParticleFxLooped(handle, false);
}
```
