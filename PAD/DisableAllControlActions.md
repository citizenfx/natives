---
ns: PAD
---

## DISABLE_ALL_CONTROL_ACTIONS

```c
// 0x5F4B6931816E599B 0x16753CF4
void DISABLE_ALL_CONTROL_ACTIONS(int padIndex);
```

Disables every control action for the given pad, blocking all input on that pad. This must be called every frame, as the game re-enables controls at the start of each frame.

## Parameters

* **padIndex**: The control system instance to use. See [`ENABLE_ALL_CONTROL_ACTIONS`](#_0xA5FFE9B05F199DE7).

## Examples

```lua
CreateThread(function()
    while true do
        DisableAllControlActions(0)
        Wait(0)
    end
end)
```

```js
setTick(() => {
    DisableAllControlActions(0);
});
```

```cs
public Main()
{
    Tick += OnTick;
}

private async Task OnTick()
{
    DisableAllControlActions(0);
}
```
