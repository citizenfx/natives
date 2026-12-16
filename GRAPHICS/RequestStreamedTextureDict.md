---
ns: GRAPHICS
---

## REQUEST_STREAMED_TEXTURE_DICT

```c
// 0xDFA2EF8E04127DD5 0x4C9B035F
void REQUEST_STREAMED_TEXTURE_DICT(char* textureDict, BOOL p1);
```

Requests the named texture dictionary to be streamed in. Pair with [HAS_STREAMED_TEXTURE_DICT_LOADED](#_0x0145F696AAAAD2E4) to wait until it is available, and release it with [SET_STREAMED_TEXTURE_DICT_AS_NO_LONGER_NEEDED](#_0xBE2CACCF5A8AA805) when finished.

## Parameters

* **textureDict**: The name of the texture dictionary to load, without its file extension.
* **p1**: Purpose unknown. Typically `false`.

## Examples

```lua
RequestStreamedTextureDict("CommonMenu", false)
while not HasStreamedTextureDictLoaded("CommonMenu") do
    Wait(0)
end
-- Use the texture dictionary...
SetStreamedTextureDictAsNoLongerNeeded("CommonMenu")
```

```js
RequestStreamedTextureDict("CommonMenu", false);
while (!HasStreamedTextureDictLoaded("CommonMenu")) {
    await Delay(0);
}
// Use the texture dictionary...
SetStreamedTextureDictAsNoLongerNeeded("CommonMenu");
```

```cs
RequestStreamedTextureDict("CommonMenu", false);
while (!HasStreamedTextureDictLoaded("CommonMenu"))
{
    await BaseScript.Delay(0);
}
// Use the texture dictionary...
SetStreamedTextureDictAsNoLongerNeeded("CommonMenu");
```
