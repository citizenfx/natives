---
ns: VEHICLE
---

## IS_THIS_MODEL_A_BICYCLE

```c
// 0xBF94DD42F63BDED2 0x328E6FF5
BOOL IS_THIS_MODEL_A_BICYCLE(Hash model);
```

Checks whether the specified model is a bicycle.

## Parameters

* **model**: The model hash to check, from [GET_HASH_KEY](#_0xD24D37CC275948CC) or [GET_ENTITY_MODEL](#_0x9F47B058362C84B5).

## Return value

True if the model is a bicycle, false otherwise.

## Examples

```lua
local model = GetEntityModel(GetVehiclePedIsIn(PlayerPedId()))
local isBicycle = IsThisModelABicycle(model)
```

```js
const model = GetEntityModel(GetVehiclePedIsIn(PlayerPedId()));
const isBicycle = IsThisModelABicycle(model);
```

```cs
int model = GetEntityModel(GetVehiclePedIsIn(PlayerPedId()));
bool isBicycle = IsThisModelABicycle(model);
```
