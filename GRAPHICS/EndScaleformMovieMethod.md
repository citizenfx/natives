---
ns: GRAPHICS
aliases: ["_POP_SCALEFORM_MOVIE_FUNCTION_VOID"]
---

## END_SCALEFORM_MOVIE_METHOD

```c
// 0xC6796A8FFA375E53 0x02DBF2D7
void END_SCALEFORM_MOVIE_METHOD();
```

Executes the scaleform movie method call started with [BEGIN_SCALEFORM_MOVIE_METHOD](#_0xF6E48914C7A8694E). Any arguments pushed in between with the `SCALEFORM_MOVIE_METHOD_ADD_PARAM_*` natives, such as [SCALEFORM_MOVIE_METHOD_ADD_PARAM_INT](#_0xC3D0841A0CC546A6), are passed to the method when this native is called.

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
