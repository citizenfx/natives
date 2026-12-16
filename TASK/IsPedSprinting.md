---
ns: TASK
---

## IS_PED_SPRINTING

```c
// 0x57E457CD2C0FC168 0x4F3E0633
BOOL IS_PED_SPRINTING(Ped ped);
```

Returns whether the ped is currently sprinting. This only checks the sprint gait; it returns `false` while the ped is running or walking. To check for a run instead, use [IS_PED_RUNNING](#_0xC5286FFC176F28A2).

## Parameters

* **ped**: The ped to check.

## Return value

`true` if the ped is sprinting, otherwise `false`.

## Examples

```lua
if IsPedSprinting(PlayerPedId()) then
    print("the player is sprinting")
end
```

```js
if (IsPedSprinting(PlayerPedId())) {
    console.log("the player is sprinting");
}
```

```cs
if (IsPedSprinting(PlayerPedId()))
{
    Debug.WriteLine("the player is sprinting");
}
```
