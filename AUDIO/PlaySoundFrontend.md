---
ns: AUDIO
---

## PLAY_SOUND_FRONTEND

```c
// 0x67C540AA08E4A6F5 0x2E458F74
void PLAY_SOUND_FRONTEND(int soundId, char* audioName, char* audioRef, BOOL p3);
```
Plays a frontend sound. The sound is looked up by its audio name and sound set (audio reference) in the game's audio data.

## Parameters

* **soundId**: The sound ID to play, or `-1` to play the sound without an ID.
* **audioName**: The name of the audio, e.g. `"SELECT"` or `"BACK"`.
* **audioRef**: The sound set the audio belongs to, e.g. `"HUD_FRONTEND_DEFAULT_SOUNDSET"`.
* **p3**: Almost always `true`. The game passes `false` for some gameplay sound sets; when in doubt, use `true`.

## Examples

```lua
-- Play the "SELECT" HUD sound
PlaySoundFrontend(-1, "SELECT", "HUD_FRONTEND_DEFAULT_SOUNDSET", true)
```

```js
// Play the "SELECT" HUD sound
PlaySoundFrontend(-1, "SELECT", "HUD_FRONTEND_DEFAULT_SOUNDSET", true);
```

```cs
// Play the "SELECT" HUD sound
PlaySoundFrontend(-1, "SELECT", "HUD_FRONTEND_DEFAULT_SOUNDSET", true);
```
