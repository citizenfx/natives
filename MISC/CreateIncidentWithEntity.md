---
ns: MISC
---

## CREATE_INCIDENT_WITH_ENTITY

```c
// 0x05983472F0494E60 0xBBC35B03
BOOL CREATE_INCIDENT_WITH_ENTITY(int dispatchService, Ped ped, int numUnits, float radius, int* outIncidentID);
```

```
NativeDB Added Parameter 6: Any p5
NativeDB Added Parameter 7: Any p6
```

## Parameters

* **dispatchService**: Refer to [ENABLE_DISPATCH_SERVICE](#_0xDC0F817884CDD856) for dispatch types
* **ped**: 
* **numUnits**: 
* **radius**: 
* **outIncidentID**: 

## Return value

Returns true if the incident was successfully made
