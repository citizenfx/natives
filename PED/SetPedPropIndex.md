---
ns: PED
---

## SET_PED_PROP_INDEX

```c
// 0x93376B65A266EB5F 0x0829F2E2
void SET_PED_PROP_INDEX(Ped ped, int componentId, int drawableId, int textureId, BOOL attach);
```

Sets a prop (accessory) on the specified ped, such as a hat, glasses, or a watch. The valid prop slots, drawables, and textures depend on the ped model: query the available counts with [GET_NUMBER_OF_PED_PROP_DRAWABLE_VARIATIONS](#_0x5FAF9754E789FB47) and [GET_NUMBER_OF_PED_PROP_TEXTURE_VARIATIONS](#_0xA6E7F1CEB523E171). To remove a prop, use [CLEAR_PED_PROP](#_0x0943E5B8E078E76E).

Components (clothing and body parts) are set with [SET_PED_COMPONENT_VARIATION](#_0x262B14F48D29DE80).

### Prop anchor points

```c
enum eAnchorPoints
{
    ANCHOR_HEAD = 0, // "p_head"
    ANCHOR_EYES = 1, // "p_eyes"
    ANCHOR_EARS = 2, // "p_ears"
    ANCHOR_MOUTH = 3, // "p_mouth"
    ANCHOR_LEFT_HAND = 4, // "p_lhand"
    ANCHOR_RIGHT_HAND = 5, // "p_rhand"
    ANCHOR_LEFT_WRIST = 6, // "p_lwrist"
    ANCHOR_RIGHT_WRIST = 7, // "p_rwrist"
    ANCHOR_HIP = 8, // "p_lhip"
    ANCHOR_LEFT_FOOT = 9, // "p_lfoot"
    ANCHOR_RIGHT_FOOT = 10, // "p_rfoot"
    ANCHOR_PH_L_HAND = 11, // "ph_lhand"
    ANCHOR_PH_R_HAND = 12, // "ph_rhand"
};
```

Common anchor points are 0 (hats), 1 (glasses), 2 (ears), 6 (watches), and 7 (bracelets).

## Parameters

* **ped**: The ped to set the prop for.
* **componentId**: The prop anchor point (see above). 0 is hats, 1 is glasses, 2 is ears, 6 is watches, and 7 is bracelets.
* **drawableId**: The prop drawable (style) index. Use [GET_NUMBER_OF_PED_PROP_DRAWABLE_VARIATIONS](#_0x5FAF9754E789FB47) to get the number of available drawables for a slot.
* **textureId**: The texture index of the prop drawable. Use [GET_NUMBER_OF_PED_PROP_TEXTURE_VARIATIONS](#_0xA6E7F1CEB523E171) to get the number of available textures for a drawable.
* **attach**: Whether to attach the prop to the ped. Most calls pass `false`.

## Examples

```lua
-- Give the player's ped a hat (anchor 0), drawable 0, texture 0.
SetPedPropIndex(PlayerPedId(), 0, 0, 0, false)
```

```js
// Give the player's ped a hat (anchor 0), drawable 0, texture 0.
SetPedPropIndex(PlayerPedId(), 0, 0, 0, false);
```

```cs
// Give the player's ped a hat (anchor 0), drawable 0, texture 0.
SetPedPropIndex(PlayerPedId(), 0, 0, 0, false);
```
