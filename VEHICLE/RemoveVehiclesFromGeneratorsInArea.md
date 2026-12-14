---
ns: VEHICLE
---

## REMOVE_VEHICLES_FROM_GENERATORS_IN_AREA

```c
// 0x46A1E1A299EC4BBA 0x42CC15E0
void REMOVE_VEHICLES_FROM_GENERATORS_IN_AREA(float x1, float y1, float z1, float x2, float y2, float z2, Any unk);
```

Removes vehicles spawned by vehicle generators inside an axis-aligned box defined by two opposite corners. This only affects ambient traffic vehicles; script-created vehicles are not removed. It is typically used after deactivating the generators in the same area.

## Parameters

* **x1**: The X coordinate of the first corner of the area.
* **y1**: The Y coordinate of the first corner of the area.
* **z1**: The Z coordinate of the first corner of the area.
* **x2**: The X coordinate of the opposite corner of the area.
* **y2**: The Y coordinate of the opposite corner of the area.
* **z2**: The Z coordinate of the opposite corner of the area.
* **unk**: Unknown, pass 0.

## Examples

```lua
RemoveVehiclesFromGeneratorsInArea(100.0, -100.0, -50.0, 200.0, 100.0, 50.0, 0)
```

```js
RemoveVehiclesFromGeneratorsInArea(100.0, -100.0, -50.0, 200.0, 100.0, 50.0, 0);
```

```cs
RemoveVehiclesFromGeneratorsInArea(100.0f, -100.0f, -50.0f, 200.0f, 100.0f, 50.0f, 0);
```
