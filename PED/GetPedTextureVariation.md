---
ns: PED
---

## GET_PED_TEXTURE_VARIATION

```c
// 0x04A355E041E004E6 0xC0A8590A
int GET_PED_TEXTURE_VARIATION(Ped ped, int componentId);
```

Returns the current texture variation index of the specified component on the ped.

## Parameters

* **ped**: The ped handle.
* **componentId**: The component id to get the texture variation from. Refer to [SET_PED_COMPONENT_VARIATION](#_0x262B14F48D29DE80).

## Return value

The texture variation index of the given component.

## Examples

```lua
local textureVariation = GetPedTextureVariation(PlayerPedId(), 3)
```

```js
const textureVariation = GetPedTextureVariation(PlayerPedId(), 3);
```

```cs
int textureVariation = GetPedTextureVariation(PlayerPedId(), 3);
```
