---
ns: HUD
---

## GET_NEXT_BLIP_INFO_ID

```c
// 0x14F96AA50D6FBEA7 0x9356E92F
Blip GET_NEXT_BLIP_INFO_ID(int blipSprite);
```

Returns the blip info ID of the next blip that has the specified blip sprite, after a call to [GET_FIRST_BLIP_INFO_ID](#_0x1BEDE233E6CD2A1F) or a previous call to this native. Keep calling it with the same sprite to iterate over every blip with that sprite; stop when the result no longer passes [DOES_BLIP_EXIST](#_0xA6DB27D19ECBB7DA).

## Parameters

* **blipSprite**: The sprite ID to look for, from the [blips game reference](https://docs.fivem.net/docs/game-references/blips/).

## Return value

The blip info ID of the next blip with the specified sprite, or an invalid blip if there are no more.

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
