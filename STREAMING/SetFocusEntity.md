---
ns: STREAMING
---

## SET_FOCUS_ENTITY

```c
// 0x198F77705FA0931D 0x18DB04AC
void SET_FOCUS_ENTITY(Entity entity);
```

Sets the entity that the streaming system focuses on. The focus point is where the game prioritizes loading and level of detail, so moving it far from the player degrades detail around the player. The player ped is the default focus. Reset the focus with [CLEAR_FOCUS](#_0x31B73D1EA9F01DA2), or check an entity with [IS_ENTITY_FOCUS](#_0x2DDFF3FB9075D747).

## Parameters

* **entity**: The entity to set as the streaming focus.

## Examples

```lua
SetFocusEntity(PlayerPedId())
Wait(1000)
-- Restore the default focus behaviour
ClearFocus()
```

```js
SetFocusEntity(PlayerPedId());
await Delay(1000);
ClearFocus();
```

```cs
SetFocusEntity(PlayerPedId());
await BaseScript.Delay(1000);
ClearFocus();
```
