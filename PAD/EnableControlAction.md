---
ns: PAD
---

## ENABLE_CONTROL_ACTION

```c
// 0x351220255D64C155 0xD2753551
void ENABLE_CONTROL_ACTION(int padIndex, int control, BOOL enable);
```

Sets whether the specified control action is enabled for the given pad. Pass true to enable the control, or false to disable it. Like [`DISABLE_CONTROL_ACTION`](#_0xFE99B66D079CF6BC), this must be called every frame, as the game resets the control state each frame.

## Parameters

* **padIndex**: The control system instance to use. See [`ENABLE_ALL_CONTROL_ACTIONS`](#_0xA5FFE9B05F199DE7).
* **control**: The [control ID](https://docs.fivem.net/docs/game-references/controls/#controls) to enable or disable.
* **enable**: True to enable the control, false to disable it.

## Examples

```lua
CreateThread(function()
    while true do
        EnableControlAction(0, 24, true) -- enable INPUT_ATTACK
        Wait(0)
    end
end)
```

```js
setTick(() => {
    EnableControlAction(0, 24, true); // enable INPUT_ATTACK
});
```

```cs
public Main()
{
    Tick += OnTick;
}

private async Task OnTick()
{
    EnableControlAction(0, 24, true); // enable INPUT_ATTACK
}
```
