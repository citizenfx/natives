---
ns: TASK
---

## IS_PED_RUNNING

```c
// 0xC5286FFC176F28A2 0xE9A5578F
BOOL IS_PED_RUNNING(Ped ped);
```

Returns whether the ped is currently running. This only checks the running gait; it returns `false` while the ped is walking, sprinting, or in a vehicle. To check for a sprint instead, use [IS_PED_SPRINTING](#_0x57E457CD2C0FC168).

## Parameters

* **ped**: The ped to check.

## Return value

`true` if the ped is running, otherwise `false`.

## Examples

```lua
if IsPedRunning(PlayerPedId()) then
    print("the player is running")
end
```

```js
if (IsPedRunning(PlayerPedId())) {
    console.log("the player is running");
}
```

```cs
if (IsPedRunning(PlayerPedId()))
{
    Debug.WriteLine("the player is running");
}
```
