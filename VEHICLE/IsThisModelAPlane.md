---
ns: VEHICLE
---

## IS_THIS_MODEL_A_PLANE

```c
// 0xA0948AB42D7BA0DE 0x3B3907BB
BOOL IS_THIS_MODEL_A_PLANE(Hash model);
```

Checks whether the specified model is a plane. This does not include helicopters; use [IS_THIS_MODEL_A_HELI](#_0xDCE4334788AF94EA) for those.

## Parameters

* **model**: The model hash to check, from [GET_HASH_KEY](#_0xD24D37CC275948CC) or [GET_ENTITY_MODEL](#_0x9F47B058362C84B5).

## Return value

True if the model is a plane, false otherwise.

## Examples

```lua
local model = GetEntityModel(GetVehiclePedIsIn(PlayerPedId()))
local isPlane = IsThisModelAPlane(model)
```

```js
const model = GetEntityModel(GetVehiclePedIsIn(PlayerPedId()));
const isPlane = IsThisModelAPlane(model);
```

```cs
int model = GetEntityModel(GetVehiclePedIsIn(PlayerPedId()));
bool isPlane = IsThisModelAPlane(model);
```
