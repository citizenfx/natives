---
ns: PED
---

## GET_PED_DRAWABLE_VARIATION

```c
// 0x67F3780DD425D4FC 0x29850FE2
int GET_PED_DRAWABLE_VARIATION(Ped ped, int componentId);
```

Returns the drawable (model) variation currently applied to a clothing component on a ped. Each component has several drawable models, such as different torso, pants or shoe models, and this returns which one is in use. The matching texture index is returned separately by [GET_PED_TEXTURE_VARIATION](#_0x04A355E041E004E6).

## Parameters

* **ped**: The ped handle.
* **componentId**: The clothing component to query, for example 0 is face, 1 is mask, 4 is legs and 6 is shoes. Refer to [SET_PED_COMPONENT_VARIATION](#_0x262B14F48D29DE80) for the full list of component IDs.

## Return value

The drawable index for the component. Optional components such as masks, parachutes/bags and kevlar return 0 when nothing is applied.

## Examples

```lua
-- Get the drawable index of the player's torso (component 3).
local torsoDrawable = GetPedDrawableVariation(PlayerPedId(), 3)
print("Torso drawable: " .. torsoDrawable)
```

```js
// Get the drawable index of the player's torso (component 3).
const torsoDrawable = GetPedDrawableVariation(PlayerPedId(), 3);
console.log(`Torso drawable: ${torsoDrawable}`);
```

```cs
// Get the drawable index of the player's torso (component 3).
int torsoDrawable = GetPedDrawableVariation(PlayerPedId(), 3);
Debug.WriteLine($"Torso drawable: {torsoDrawable}");
```
