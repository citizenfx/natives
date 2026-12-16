---
ns: AUDIO
---

## SET_USER_RADIO_CONTROL_ENABLED

```c
// 0x19F21E63AE6EAE4E 0x52E054CE
void SET_USER_RADIO_CONTROL_ENABLED(BOOL toggle);
```

Enables or disables the local player's control over the radio. When disabled, the player cannot change the radio station, allowing scripted audio to take over; when enabled, control is restored.

## Parameters

* **toggle**: Whether the user's radio control is enabled.

## Examples

```lua
SetUserRadioControlEnabled(false)
-- scripted audio plays here
SetUserRadioControlEnabled(true)
```

```js
SetUserRadioControlEnabled(false);
// scripted audio plays here
SetUserRadioControlEnabled(true);
```

```cs
SetUserRadioControlEnabled(false);
// scripted audio plays here
SetUserRadioControlEnabled(true);
```
