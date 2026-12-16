---
ns: VEHICLE
---

## IS_THIS_MODEL_A_BOAT

```c
// 0x45A9187928F4B9E3 0x10F6085C
BOOL IS_THIS_MODEL_A_BOAT(Hash model);
```

Checks whether the specified model is a boat. Submersibles such as the Avisa are not considered boats by this native.

## Parameters

* **model**: The model hash to check, from [GET_HASH_KEY](#_0xD24D37CC275948CC) or [GET_ENTITY_MODEL](#_0x9F47B058362C84B5).

## Return value

True if the model is a boat, false otherwise.

## Examples

```lua
local model = GetEntityModel(GetVehiclePedIsIn(PlayerPedId()))
local isBoat = IsThisModelABoat(model)
```

```js
const model = GetEntityModel(GetVehiclePedIsIn(PlayerPedId()));
const isBoat = IsThisModelABoat(model);
```

```cs
int model = GetEntityModel(GetVehiclePedIsIn(PlayerPedId()));
bool isBoat = IsThisModelABoat(model);
```
