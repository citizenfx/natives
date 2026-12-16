---
ns: HUD
---

## GET_FIRST_BLIP_INFO_ID

```c
// 0x1BEDE233E6CD2A1F 0x64C0273D
Blip GET_FIRST_BLIP_INFO_ID(int blipSprite);
```

Returns the blip info ID of the first blip that has the specified blip sprite. Use this together with [GET_NEXT_BLIP_INFO_ID](#_0x14F96AA50D6FBEA7) to iterate over every blip with the sprite: check the result with [DOES_BLIP_EXIST](#_0xA6DB27D19ECBB7DA), then keep calling [GET_NEXT_BLIP_INFO_ID](#_0x14F96AA50D6FBEA7) with the same sprite until it returns a blip that no longer exists.

## Parameters

* **blipSprite**: The sprite ID to look for, from the [blips game reference](https://docs.fivem.net/docs/game-references/blips/).

## Return value

The blip info ID of the first blip with the specified sprite, or an invalid blip if there are none.

## Examples

```lua
local waypointSprite = GetWaypointBlipEnumId()
local blip = GetFirstBlipInfoId(waypointSprite)
while DoesBlipExist(blip) do
    print(blip)
    blip = GetNextBlipInfoId(waypointSprite)
    Wait(0)
end
```

```js
const waypointSprite = GetWaypointBlipEnumId();
let blip = GetFirstBlipInfoId(waypointSprite);
while (DoesBlipExist(blip)) {
    console.log(blip);
    blip = GetNextBlipInfoId(waypointSprite);
    await Delay(0);
}
```

```cs
int waypointSprite = GetWaypointBlipEnumId();
int blip = GetFirstBlipInfoId(waypointSprite);
while (DoesBlipExist(blip))
{
    Debug.WriteLine(blip);
    blip = GetNextBlipInfoId(waypointSprite);
    await BaseScript.Delay(0);
}
```
