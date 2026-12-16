---
ns: STREAMING
---

## HAS_NAMED_PTFX_ASSET_LOADED

```c
// 0x8702416E512EC454 0x9ACC6446
BOOL HAS_NAMED_PTFX_ASSET_LOADED(char* fxName);
```
Returns whether a named particle fx asset has finished loading. Request one with [REQUEST_NAMED_PTFX_ASSET](#_0xB80D8756B4668AB6).

## Parameters

* **fxName**: The name of the particle fx asset, for example `scr_ch_finale`.

## Return value

Returns `true` if the particle fx asset is loaded, otherwise `false`.

## Examples

```lua
RequestNamedPtfxAsset("scr_ch_finale")
while not HasNamedPtfxAssetLoaded("scr_ch_finale") do
    Wait(0)
end
```

```js
RequestNamedPtfxAsset("scr_ch_finale");
while (!HasNamedPtfxAssetLoaded("scr_ch_finale")) {
    await Delay(0);
}
```

```cs
RequestNamedPtfxAsset("scr_ch_finale");
while (!HasNamedPtfxAssetLoaded("scr_ch_finale"))
{
    await Delay(0);
}
```
