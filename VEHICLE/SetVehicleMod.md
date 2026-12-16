---
ns: VEHICLE
---

## SET_VEHICLE_MOD

```c
// 0x6AF0636DDEDCB6DD 0xB52E5ED5
void SET_VEHICLE_MOD(Vehicle vehicle, int modType, int modIndex, BOOL customTires);
```

Applies a mod to a vehicle, replacing whatever mod is currently installed in the given `modType` slot. `modIndex` is a 0-based index into the list of mods available for that `modType`; use [`GET_NUM_VEHICLE_MODS`](#_0xE38E9162A2500646) to get the valid range, or pass `-1` to remove the mod. `customTires` only applies to wheel mods (`modType` 23 or 24).

### modType values

- `0`: Spoiler
- `1`: Front bumper
- `2`: Rear bumper
- `3`: Side skirt
- `4`: Exhaust
- `5`: Chassis
- `6`: Grille
- `7`: Bonnet
- `8`: Left wing
- `9`: Right wing
- `10`: Roof
- `11`: Engine
- `12`: Brakes
- `13`: Gearbox
- `14`: Horn
- `15`: Suspension
- `16`: Armour
- `17`: Nitrous
- `18`: Turbo
- `19`: Subwoofer
- `20`: Tyre smoke
- `21`: Hydraulics
- `22`: Xenon lights
- `23`: Wheels
- `24`: Rear wheels (or hydraulics)
- `25`: Plate holder
- `26`: Plate vanity
- `27`: Interior 1
- `28`: Interior 2
- `29`: Interior 3
- `30`: Interior 4
- `31`: Interior 5
- `32`: Seats
- `33`: Steering wheel
- `34`: Knob
- `35`: Plaque
- `36`: ICE
- `37`: Trunk
- `38`: Hydro
- `39`: Engine bay 1
- `40`: Engine bay 2
- `41`: Engine bay 3
- `42`: Chassis 2
- `43`: Chassis 3
- `44`: Chassis 4
- `45`: Chassis 5
- `46`: Left door
- `47`: Right door
- `48`: Livery
- `49`: Lightbar

## Parameters

* **vehicle**: The vehicle to modify.
* **modType**: The mod slot to change (see the `modType` values above).
* **modIndex**: The 0-based index of the mod to install, or `-1` to remove the mod. Valid values range from `0` to `GET_NUM_VEHICLE_MODS(vehicle, modType) - 1`.
* **customTires**: Whether to use custom tires. Only relevant for wheel mods (`modType` 23 or 24); pass `false` otherwise.

## Examples

```lua
local vehicle = GetPlayersLastVehicle()
local modType = 0 -- spoiler
local numMods = GetNumVehicleMods(vehicle, modType)

if numMods > 0 then
    -- Install the last available spoiler mod
    SetVehicleMod(vehicle, modType, numMods - 1, false)
end
```

```js
const vehicle = GetPlayersLastVehicle();
const modType = 0; // spoiler
const numMods = GetNumVehicleMods(vehicle, modType);

if (numMods > 0) {
    // Install the last available spoiler mod
    SetVehicleMod(vehicle, modType, numMods - 1, false);
}
```

```cs
int vehicle = GetPlayersLastVehicle();
int modType = 0; // spoiler
int numMods = GetNumVehicleMods(vehicle, modType);

if (numMods > 0)
{
    // Install the last available spoiler mod
    SetVehicleMod(vehicle, modType, numMods - 1, false);
}
```
