---
ns: ENTITY
---

## IS_ENTITY_PLAYING_ANIM

```c
// 0x1F0B79228E461EC9 0x0D130D34
BOOL IS_ENTITY_PLAYING_ANIM(Entity entity, char* animDict, char* animName, int taskFlag);
```

Checks whether the entity is currently playing the given animation from the given animation dictionary.

See also [`IS_SCRIPTED_SCENARIO_PED_USING_CONDITIONAL_ANIM`](#_0x6EC47A344923E1ED).

[Animations list](https://alexguirre.github.io/animations-list/)

## Parameters

* **entity**: The entity to check.
* **animDict**: The animation dictionary name, e.g. `creatures@shark@move`.
* **animName**: The animation name within the dictionary, e.g. `attack_player`.
* **taskFlag**: The animation task flag to check. Most scripts pass `3`; `2` checks synchronized scene animations.

## Return value

`true` if the entity is playing the animation, otherwise `false`.

## Examples

```lua
local entity = PlayerPedId()
local isPlaying = IsEntityPlayingAnim(entity, "creatures@shark@move", "attack_player", 3)
```

```js
const entity = PlayerPedId();
const isPlaying = IsEntityPlayingAnim(entity, "creatures@shark@move", "attack_player", 3);
```

```cs
int entity = PlayerPedId();
bool isPlaying = IsEntityPlayingAnim(entity, "creatures@shark@move", "attack_player", 3);
```
