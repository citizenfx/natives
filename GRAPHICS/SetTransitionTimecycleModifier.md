---
ns: GRAPHICS
---

## SET_TRANSITION_TIMECYCLE_MODIFIER

```c
// 0x3BCF567485E1971C 0xBB2BA72A
void SET_TRANSITION_TIMECYCLE_MODIFIER(char* modifierName, float transition);
```

This native doesn't work like [`SetWeatherTypeTransition`](#_0x578C752848ECFA0C).

## Parameters

* **modifierName**: The name of a timecycle
* **transition**: The speed to transition to `modifierName`. Appears to be half-seconds (?)
