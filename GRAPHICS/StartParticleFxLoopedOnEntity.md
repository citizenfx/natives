---
ns: GRAPHICS
---

## START_PARTICLE_FX_LOOPED_ON_ENTITY

```c
// 0x1AE42C1660FD6517 0x0D06FF62
int START_PARTICLE_FX_LOOPED_ON_ENTITY(char* effectName, Entity entity, float xOffset, float yOffset, float zOffset, float xRot, float yRot, float zRot, float scale, BOOL xAxis, BOOL yAxis, BOOL zAxis);
```
Starts a looped particle effect attached to an entity. Pass the returned handle to [STOP_PARTICLE_FX_LOOPED](#_0x8F75998877616996) to stop the effect, use [DOES_PARTICLE_FX_LOOPED_EXIST](#_0x74AFEF0D2E1E409B) to check if it is still running, or [START_PARTICLE_FX_LOOPED_AT_COORD](#_0xE184F4F0DC5910E7) to start one at a fixed position instead.

## Parameters

* **effectName**: The name of the particle effect to start, for example `scr_agency3b_proj_rpg_trail`.
* **entity**: The entity to attach the effect to.
* **xOffset**: The X offset from the entity's position.
* **yOffset**: The Y offset from the entity's position.
* **zOffset**: The Z offset from the entity's position.
* **xRot**: The X rotation of the effect, in degrees.
* **yRot**: The Y rotation of the effect, in degrees.
* **zRot**: The Z rotation of the effect, in degrees.
* **scale**: The size scale of the effect.
* **xAxis**: If true, the effect follows the entity's rotation on the X axis.
* **yAxis**: If true, the effect follows the entity's rotation on the Y axis.
* **zAxis**: If true, the effect follows the entity's rotation on the Z axis.

## Return value

A handle to the started particle effect.

## Examples

```lua
local ptfx = StartParticleFxLoopedOnEntity("scr_agency3b_proj_rpg_trail", PlayerPedId(), 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 1.0, false, false, false)
```

```js
const ptfx = StartParticleFxLoopedOnEntity("scr_agency3b_proj_rpg_trail", PlayerPedId(), 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 1.0, false, false, false);
```

```cs
int ptfx = StartParticleFxLoopedOnEntity("scr_agency3b_proj_rpg_trail", PlayerPedId(), 0f, 0f, 0f, 0f, 0f, 0f, 1f, false, false, false);
```
