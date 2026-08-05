---
ns: PED
---

## REVIVE_INJURED_PED

```c
// 0x8D8ACD8388CD99CE 0x14D3E6E3
void REVIVE_INJURED_PED(Ped ped);
```

```
It will revive/cure the injured ped. The condition is ped must not be dead.  
Upon setting and converting the health int, found, if health falls below 5, the ped will lay on the ground in pain(Maximum default health is 100).  
This function is well suited there.  
```

## Parameters

* **ped**: 
