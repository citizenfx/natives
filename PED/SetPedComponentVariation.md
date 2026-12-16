---
ns: PED
---

## SET_PED_COMPONENT_VARIATION

```c
// 0x262B14F48D29DE80 0xD4F7B05C
void SET_PED_COMPONENT_VARIATION(Ped ped, int componentId, int drawableId, int textureId, int paletteId);
```

Sets the drawable, texture, and palette of a single component on a ped, such as the head, hair, torso, or legs. The valid component IDs, drawable IDs, and texture IDs depend on the ped model: query the number of drawables and textures available with [GET_NUMBER_OF_PED_DRAWABLE_VARIATIONS](#_0x27561561732A7842) and [GET_NUMBER_OF_PED_TEXTURE_VARIATIONS](#_0x8F7156A3142A6BAD).

Props such as hats and glasses are set separately with [SET_PED_PROP_INDEX](#_0x93376B65A266EB5F).

### Component IDs

```c
enum ePedVarComp
{
    PV_COMP_HEAD = 0, // "HEAD"
    PV_COMP_BERD = 1, // "BEARD"
    PV_COMP_HAIR = 2, // "HAIR"
    PV_COMP_UPPR = 3, // "UPPER"
    PV_COMP_LOWR = 4, // "LOWER"
    PV_COMP_HAND = 5, // "HAND"
    PV_COMP_FEET = 6, // "FEET"
    PV_COMP_TEEF = 7, // "TEETH"
    PV_COMP_ACCS = 8, // "ACCESSORIES"
    PV_COMP_TASK = 9, // "TASK"
    PV_COMP_DECL = 10, // "DECL"
    PV_COMP_JBIB = 11, // "JBIB"
};
```

For `mp_m_freemode_01` and `mp_f_freemode_01` models the component slots are different: 0 Face, 1 Mask, 2 Hair, 3 Torso, 4 Leg, 5 Parachute / bag, 6 Shoes, 7 Accessory, 8 Undershirt, 9 Kevlar, 10 Badge, 11 Torso 2.

## Parameters

* **ped**: The ped to set the component variation for.
* **componentId**: The component slot to set (see Component IDs).
* **drawableId**: The drawable (style) index for the component. Use [GET_NUMBER_OF_PED_DRAWABLE_VARIATIONS](#_0x27561561732A7842) to get the number of available drawables for a component.
* **textureId**: The texture index of the drawable. Use [GET_NUMBER_OF_PED_TEXTURE_VARIATIONS](#_0x8F7156A3142A6BAD) to get the number of available textures for a drawable.
* **paletteId**: The color palette index of the drawable, usually between 0 and 3.

## Examples

```lua
-- Set the player's torso (component 3) to drawable 0, texture 0, palette 0.
SetPedComponentVariation(PlayerPedId(), 3, 0, 0, 0)
```

```js
// Set the player's torso (component 3) to drawable 0, texture 0, palette 0.
SetPedComponentVariation(PlayerPedId(), 3, 0, 0, 0);
```

```cs
// Set the player's torso (component 3) to drawable 0, texture 0, palette 0.
SetPedComponentVariation(PlayerPedId(), 3, 0, 0, 0);
```
