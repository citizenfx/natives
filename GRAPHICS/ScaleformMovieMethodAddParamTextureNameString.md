---
ns: GRAPHICS
aliases: ["_PUSH_SCALEFORM_MOVIE_FUNCTION_PARAMETER_STRING","_PUSH_SCALEFORM_MOVIE_METHOD_PARAMETER_STRING"]
---

## SCALEFORM_MOVIE_METHOD_ADD_PARAM_TEXTURE_NAME_STRING

```c
// 0xBA7148484BD90365 0x4DAAD55B
void SCALEFORM_MOVIE_METHOD_ADD_PARAM_TEXTURE_NAME_STRING(char* string);
```
Adds a texture name string as the next parameter for a scaleform method call, between [BEGIN_SCALEFORM_MOVIE_METHOD](#_0xF6E48914C7A8694E) and [END_SCALEFORM_MOVIE_METHOD](#_0xC6796A8FFA375E53).

## Parameters

* **string**: The texture name string to add as a parameter.

## Examples

```lua
local scaleform = RequestScaleformMovie("instructional_buttons")
while not HasScaleformMovieLoaded(scaleform) do
    Wait(0)
end

BeginScaleformMovieMethod(scaleform, "SET_ICON")
ScaleformMovieMethodAddParamTextureNameString("char_default")
EndScaleformMovieMethod()
```

```js
const scaleform = RequestScaleformMovie("instructional_buttons");
while (!HasScaleformMovieLoaded(scaleform)) {
    await Delay(0);
}

BeginScaleformMovieMethod(scaleform, "SET_ICON");
ScaleformMovieMethodAddParamTextureNameString("char_default");
EndScaleformMovieMethod();
```

```cs
int scaleform = RequestScaleformMovie("instructional_buttons");
while (!HasScaleformMovieLoaded(scaleform))
{
    await Delay(0);
}

BeginScaleformMovieMethod(scaleform, "SET_ICON");
ScaleformMovieMethodAddParamTextureNameString("char_default");
EndScaleformMovieMethod();
```
