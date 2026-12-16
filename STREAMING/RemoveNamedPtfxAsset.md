---
ns: STREAMING
aliases: ["_REMOVE_NAMED_PTFX_ASSET"]
---

## REMOVE_NAMED_PTFX_ASSET

```c
// 0x5F61EBBE1A00F96D 0xC44762A1
void REMOVE_NAMED_PTFX_ASSET(char* fxName);
```

Removes a named particle effect asset from memory, freeing resources previously reserved with [REQUEST_NAMED_PTFX_ASSET](#_0xB80D8756B4668AB6). It is typically paired with [HAS_NAMED_PTFX_ASSET_LOADED](#_0x8702416E512EC454) to check whether the asset is loaded before removing it.

## Parameters

* **fxName**: The name of the particle effect asset to remove.

## Examples

```lua
RequestNamedPtfxAsset("scr_ba_club")
while not HasNamedPtfxAssetLoaded("scr_ba_club") do
  Wait(0)
end

-- use the particle effect

RemoveNamedPtfxAsset("scr_ba_club")
```

```js
RequestNamedPtfxAsset("scr_ba_club");
while (!HasNamedPtfxAssetLoaded("scr_ba_club")) {
  await Delay(0);
}

// use the particle effect

RemoveNamedPtfxAsset("scr_ba_club");
```

```cs
RequestNamedPtfxAsset("scr_ba_club");
while (!HasNamedPtfxAssetLoaded("scr_ba_club"))
{
  await BaseScript.Delay(0);
}

// use the particle effect

RemoveNamedPtfxAsset("scr_ba_club");
```
