---
ns: GRAPHICS
---

## START_PARTICLE_FX_LOOPED_AT_COORD

```c
// 0xE184F4F0DC5910E7 0xD348E3E6
int START_PARTICLE_FX_LOOPED_AT_COORD(char* effectName, float x, float y, float z, float xRot, float yRot, float zRot, float scale, BOOL xAxis, BOOL yAxis, BOOL zAxis, BOOL p11);
```

Starts a looping particle effect at the given world coordinates and returns a handle to it. Store the handle and use [DOES_PARTICLE_FX_LOOPED_EXIST](#_0x74AFEF0D2E1E409B) to check whether the effect is still active and [STOP_PARTICLE_FX_LOOPED](#_0x8F75998877616996) to stop it.

The particle effect's asset must be loaded first with [REQUEST_NAMED_PTFX_ASSET](#_0xB80D8756B4668AB6), and the asset must be set for the next call with [USE_PARTICLE_FX_ASSET](#_0x6C38AF3693A69A91) before starting the effect.

## Parameters

* **effectName**: The name of the particle effect to start, for example `"scr_fbi_falling_debris"`.
* **x**: The world X coordinate to start the effect at.
* **y**: The world Y coordinate to start the effect at.
* **z**: The world Z coordinate to start the effect at.
* **xRot**: The rotation of the effect around the X axis, in degrees.
* **yRot**: The rotation of the effect around the Y axis, in degrees.
* **zRot**: The rotation of the effect around the Z axis, in degrees.
* **scale**: The size multiplier of the effect, where `1.0` is the default size.
* **xAxis**: Unknown flag; the game scripts always pass `false`.
* **yAxis**: Unknown flag; the game scripts always pass `false`.
* **zAxis**: Unknown flag; the game scripts always pass `false`.
* **p11**: Unknown flag; the game scripts almost always pass `false`.

## Return value

A handle to the started particle effect. If the effect could not be created, the handle is invalid and [DOES_PARTICLE_FX_LOOPED_EXIST](#_0x74AFEF0D2E1E409B) returns `false`.

## Examples

```lua
RequestNamedPtfxAsset("scr_apartment_mp")
while not HasNamedPtfxAssetLoaded("scr_apartment_mp") do
    Wait(0)
end
UseParticleFxAsset("scr_apartment_mp")
local handle = StartParticleFxLoopedAtCoord("scr_apa_jacuzzi_wade", 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 1.0, false, false, false, false)
Wait(5000)
if DoesParticleFxLoopedExist(handle) then
    StopParticleFxLooped(handle, false)
end
```

```js
RequestNamedPtfxAsset("scr_apartment_mp");
while (!HasNamedPtfxAssetLoaded("scr_apartment_mp")) {
    await Delay(0);
}
UseParticleFxAsset("scr_apartment_mp");
const handle = StartParticleFxLoopedAtCoord("scr_apa_jacuzzi_wade", 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 1.0, false, false, false, false);
await Delay(5000);
if (DoesParticleFxLoopedExist(handle)) {
    StopParticleFxLooped(handle, false);
}
```

```cs
RequestNamedPtfxAsset("scr_apartment_mp");
while (!HasNamedPtfxAssetLoaded("scr_apartment_mp"))
{
    await BaseScript.Delay(0);
}
UseParticleFxAsset("scr_apartment_mp");
int handle = StartParticleFxLoopedAtCoord("scr_apa_jacuzzi_wade", 0.0f, 0.0f, 0.0f, 0.0f, 0.0f, 0.0f, 1.0f, false, false, false, false);
await BaseScript.Delay(5000);
if (DoesParticleFxLoopedExist(handle))
{
    StopParticleFxLooped(handle, false);
}
```
