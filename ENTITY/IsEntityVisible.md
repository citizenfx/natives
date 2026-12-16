---
ns: ENTITY
---

## IS_ENTITY_VISIBLE

```c
// 0x47D6F43D77935C75 0x120B4ED5
BOOL IS_ENTITY_VISIBLE(Entity entity);
```

Returns whether the entity is marked as visible. This checks the flag set by [SET_ENTITY_VISIBLE](#_0xEA1C610A04DB6BBB), not whether the entity is actually on screen.

## Parameters

* **entity**: The entity to check.

## Return value

`true` if the entity is visible, otherwise `false`.

## Examples

```lua
if not IsEntityVisible(PlayerPedId()) then
    SetEntityVisible(PlayerPedId(), true, false)
end
```

```js
if (!IsEntityVisible(PlayerPedId())) {
    SetEntityVisible(PlayerPedId(), true, false);
}
```

```cs
if (!IsEntityVisible(PlayerPedId()))
{
    SetEntityVisible(PlayerPedId(), true, false);
}
```
