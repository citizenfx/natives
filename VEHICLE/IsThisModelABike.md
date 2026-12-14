---
ns: VEHICLE
---

## IS_THIS_MODEL_A_BIKE

```c
// 0xB50C0B0CEDC6CE84 0x7E702CDD
BOOL IS_THIS_MODEL_A_BIKE(Hash model);
```

Checks whether the specified model is a motorcycle. This also returns true for bicycles and quadbikes; use [IS_THIS_MODEL_A_BICYCLE](#_0xBF94DD42F63BDED2) or [IS_THIS_MODEL_A_QUADBIKE](#_0x39DAC362EE65FA28) to distinguish them.

## Parameters

* **model**: The model hash to check, from [GET_HASH_KEY](#_0xD24D37CC275948CC) or [GET_ENTITY_MODEL](#_0x9F47B058362C84B5).

## Return value

True if the model is a motorcycle (or bicycle/quadbike), false otherwise.

## Examples

```lua
local model = GetEntityModel(GetVehiclePedIsIn(PlayerPedId()))
local isBike = IsThisModelABike(model)
```

```js
const model = GetEntityModel(GetVehiclePedIsIn(PlayerPedId()));
const isBike = IsThisModelABike(model);
```

```cs
int model = GetEntityModel(GetVehiclePedIsIn(PlayerPedId()));
bool isBike = IsThisModelABike(model);
```
