---
ns: PAD
---

## DISABLE_CONTROL_ACTION

```c
// 0xFE99B66D079CF6BC 0x3800C0DC
void DISABLE_CONTROL_ACTION(int padIndex, int control, BOOL disable);
```

Disables the specified control action for the given pad, so the game stops responding to that input. This must be called every frame, as the game re-enables controls at the start of each frame. Use [`IS_DISABLED_CONTROL_PRESSED`](#_0xE2587F8CBBD87B1D) and the other disabled-control natives to still read the raw input of a disabled control.

## Parameters

* **padIndex**: The control system instance to use. See [`ENABLE_ALL_CONTROL_ACTIONS`](#_0xA5FFE9B05F199DE7).
* **control**: The [control ID](https://docs.fivem.net/docs/game-references/controls/#controls) to disable.
* **disable**: True to disable the control, false to re-enable it.

## Examples

```lua
CreateThread(function()
    while true do
        DisableControlAction(0, 24, true) -- disable INPUT_ATTACK
        Wait(0)
    end
end)
```

```js
setTick(() => {
    DisableControlAction(0, 24, true); // disable INPUT_ATTACK
});
```

```cs
public Main()
{
    Tick += OnTick;
}

private async Task OnTick()
{
    DisableControlAction(0, 24, true); // disable INPUT_ATTACK
}
```
