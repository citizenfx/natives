---
ns: GRAPHICS
aliases: ["_PUSH_SCALEFORM_MOVIE_FUNCTION"]
---

## BEGIN_SCALEFORM_MOVIE_METHOD

```c
// 0xF6E48914C7A8694E 0x215ABBE8
BOOL BEGIN_SCALEFORM_MOVIE_METHOD(int scaleform, char* methodName);
```

Starts a method call on a scaleform movie. The movie must first be loaded with [REQUEST_SCALEFORM_MOVIE](#_0x11FE353CF9733E6F); use [HAS_SCALEFORM_MOVIE_LOADED](#_0x85F01B8D5B90570E) to wait for it to finish loading.

After starting the method, push its arguments with the `SCALEFORM_MOVIE_METHOD_ADD_PARAM_*` natives, such as [SCALEFORM_MOVIE_METHOD_ADD_PARAM_INT](#_0xC3D0841A0CC546A6). The call is only executed when [END_SCALEFORM_MOVIE_METHOD](#_0xC6796A8FFA375E53) is invoked.

## Parameters

* **scaleform**: The scaleform movie handle returned by [REQUEST_SCALEFORM_MOVIE](#_0x11FE353CF9733E6F).
* **methodName**: The name of the ActionScript method to call on the scaleform movie.

## Return value

Returns `true` if the method call was queued successfully, which requires the scaleform movie to be loaded; otherwise `false`.

## Examples

```lua
local scaleform = RequestScaleformMovie("instructional_buttons")
while not HasScaleformMovieLoaded(scaleform) do
    Wait(0)
end
BeginScaleformMovieMethod(scaleform, "SET_CLEAR_SPACE")
ScaleformMovieMethodAddParamFloat(200.0)
EndScaleformMovieMethod()
```

```js
const scaleform = RequestScaleformMovie("instructional_buttons");
while (!HasScaleformMovieLoaded(scaleform)) {
    await Delay(0);
}
BeginScaleformMovieMethod(scaleform, "SET_CLEAR_SPACE");
ScaleformMovieMethodAddParamFloat(200.0);
EndScaleformMovieMethod();
```

```cs
int scaleform = RequestScaleformMovie("instructional_buttons");
while (!HasScaleformMovieLoaded(scaleform))
{
    await BaseScript.Delay(0);
}
BeginScaleformMovieMethod(scaleform, "SET_CLEAR_SPACE");
ScaleformMovieMethodAddParamFloat(200.0f);
EndScaleformMovieMethod();
```
