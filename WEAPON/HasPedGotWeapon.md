---
ns: WEAPON
---

## HAS_PED_GOT_WEAPON

```c
// 0x8DECB02F88F428BC 0x43D2FA82
BOOL HAS_PED_GOT_WEAPON(Ped ped, Hash weaponHash, BOOL p2);
```

Returns whether the ped has the specified weapon in their inventory. This does not tell you whether the weapon is currently equipped or selected, only whether the ped owns it.

Pass `false` for `p2` to check for the specific weapon in `weaponHash`. To check whether the ped is carrying any weapon at all, pass `0` for `weaponHash` and `2` for `p2`.

## Parameters

* **ped**: The ped to check.
* **weaponHash**: The hash of the weapon to check for. Use `GetHashKey`/`joaat` to obtain the hash.
* **p2**: Pass `false` to check for the specific weapon. Pass `2` together with `weaponHash` `0` to check whether the ped has any weapon at all.

## Return value

`true` if the ped has the weapon, `false` otherwise.

## Examples

```lua
local ped = PlayerPedId()

if HasPedGotWeapon(ped, GetHashKey("WEAPON_PISTOL"), false) then
    print("The ped has a pistol")
end
```

```js
const ped = PlayerPedId();

if (HasPedGotWeapon(ped, GetHashKey("WEAPON_PISTOL"), false)) {
    console.log("The ped has a pistol");
}
```

```cs
int ped = PlayerPedId();

if (HasPedGotWeapon(ped, GetHashKey("WEAPON_PISTOL"), false))
{
    Debug.WriteLine("The ped has a pistol");
}
```
