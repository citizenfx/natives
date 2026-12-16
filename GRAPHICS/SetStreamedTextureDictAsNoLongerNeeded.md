---
ns: GRAPHICS
---

## SET_STREAMED_TEXTURE_DICT_AS_NO_LONGER_NEEDED

```c
// 0xBE2CACCF5A8AA805 0xF07DDA38
void SET_STREAMED_TEXTURE_DICT_AS_NO_LONGER_NEEDED(char* textureDict);
```

Marks a streamed texture dictionary as no longer needed, allowing the game to unload it. Call this when you're finished with a texture dictionary that was loaded with [REQUEST_STREAMED_TEXTURE_DICT](#_0xDFA2EF8E04127DD5).

## Parameters

* **textureDict**: The name of the texture dictionary to release, for example `"CommonMenu"`.

## Examples

```lua
RequestStreamedTextureDict("CommonMenu", false)
while not HasStreamedTextureDictLoaded("CommonMenu") do
    Wait(0)
end
-- use the texture dictionary
SetStreamedTextureDictAsNoLongerNeeded("CommonMenu")
```

```js
RequestStreamedTextureDict("CommonMenu", false);
while (!HasStreamedTextureDictLoaded("CommonMenu")) {
    await Delay(0);
}
// use the texture dictionary
SetStreamedTextureDictAsNoLongerNeeded("CommonMenu");
```

```cs
RequestStreamedTextureDict("CommonMenu", false);
while (!HasStreamedTextureDictLoaded("CommonMenu"))
{
    await BaseScript.Delay(0);
}
// use the texture dictionary
SetStreamedTextureDictAsNoLongerNeeded("CommonMenu");
```
