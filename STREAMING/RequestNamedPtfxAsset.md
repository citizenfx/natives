---
ns: STREAMING
---

## REQUEST_NAMED_PTFX_ASSET

```c
// 0xB80D8756B4668AB6 0xCFEA19A9
void REQUEST_NAMED_PTFX_ASSET(char* fxName);
```

Requests a named particle effects (PTFX) asset so that its effects can be spawned. Wait until it has loaded with [HAS_NAMED_PTFX_ASSET_LOADED](#_0x8702416E512EC454) before using the effects.

## Parameters

* **fxName**: The name of the particle effects asset to request.

## Examples

```lua
RequestNamedPtfxAsset("scr_indep_fireworks")
while not HasNamedPtfxAssetLoaded("scr_indep_fireworks") do
    Wait(0)
end
```

```js
RequestNamedPtfxAsset("scr_indep_fireworks");
while (!HasNamedPtfxAssetLoaded("scr_indep_fireworks")) {
    await Delay(0);
}
```

```cs
RequestNamedPtfxAsset("scr_indep_fireworks");
while (!HasNamedPtfxAssetLoaded("scr_indep_fireworks"))
{
    await BaseScript.Delay(0);
}
```
