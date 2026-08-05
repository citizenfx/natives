---
ns: AUDIO
---

## RELEASE_SOUND_ID

```c
// 0x353FC880830B88FA 0x9C080899
void RELEASE_SOUND_ID(int soundId);
```

This should be called once a sound has finished being manipulated by the script so that its SoundId can be released and re-used.

## Parameters

* **soundId**:
