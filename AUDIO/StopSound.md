---
ns: AUDIO
---

## STOP_SOUND

```c
// 0xA3B0C41BA5CC0BB5 0xCD7F4030
void STOP_SOUND(int soundId);
```

Stops the sound from currently playing, there isn't a way to resume a sound
after stopping it.

## Parameters

* **soundId**: The sound id to stop
