---
ns: VEHICLE
---

## IS_THIS_MODEL_A_HELI

```c
// 0xDCE4334788AF94EA 0x8AF7F568
BOOL IS_THIS_MODEL_A_HELI(Hash model);
```

Checks whether the specified model is a helicopter.

## Parameters

* **model**: The model hash to check, from [GET_HASH_KEY](#_0xD24D37CC275948CC) or [GET_ENTITY_MODEL](#_0x9F47B058362C84B5).

## Return value

True if the model is a helicopter, false otherwise.

## Examples

```lua
local model = GetEntityModel(GetVehiclePedIsIn(PlayerPedId()))
local isHeli = IsThisModelAHeli(model)
```

```js
const model = GetEntityModel(GetVehiclePedIsIn(PlayerPedId()));
const isHeli = IsThisModelAHeli(model);
```

```cs
int model = GetEntityModel(GetVehiclePedIsIn(PlayerPedId()));
bool isHeli = IsThisModelAHeli(model);
```
