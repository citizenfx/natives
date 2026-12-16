---
ns: GRAPHICS
---

## HAS_STREAMED_TEXTURE_DICT_LOADED

```c
// 0x0145F696AAAAD2E4 0x3F436EEF
BOOL HAS_STREAMED_TEXTURE_DICT_LOADED(char* textureDict);
```
Returns whether a streamed texture dictionary has finished loading. See [REQUEST_STREAMED_TEXTURE_DICT](#_0xDFA2EF8E04127DD5).

## Parameters

* **textureDict**: The name of the texture dictionary to check, for example `CommonMenu`.

## Return value

Returns `true` if the texture dictionary is loaded, otherwise `false`.

## Examples

```lua
RequestStreamedTextureDict("CommonMenu", false)
while not HasStreamedTextureDictLoaded("CommonMenu") do
    Wait(0)
end
```

```js
RequestStreamedTextureDict("CommonMenu", false);
while (!HasStreamedTextureDictLoaded("CommonMenu")) {
    await Delay(0);
}
```

```cs
RequestStreamedTextureDict("CommonMenu", false);
while (!HasStreamedTextureDictLoaded("CommonMenu"))
{
    await Delay(0);
}
```
