---
ns: PED
aliases: ["0xAFC976FD0580C7B3"]
---

## SET_PED_UPPER_BODY_DAMAGE_ONLY

```c
// 0xAFC976FD0580C7B3 0x1572022A
void SET_PED_UPPER_BODY_DAMAGE_ONLY(Ped ped, BOOL toggle);
```

Sets whether damage animations only play on the ped's upper body. This toggles config flag `7` (`CPED_CONFIG_FLAG_UpperBodyDamageAnimsOnly`), see [SET_PED_CONFIG_FLAG](#_0x1913FE4CBF41C463).

## Parameters

* **ped**: The ped to change.
* **toggle**: `true` to limit damage animations to the upper body, `false` to disable this.

## Examples

```lua
local ped = PlayerPedId()

SetPedUpperBodyDamageOnly(ped, true)
print(GetPedConfigFlag(ped, 7, true)) -- the flag is now set
```
