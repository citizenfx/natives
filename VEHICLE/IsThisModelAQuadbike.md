---
ns: VEHICLE
---

## IS_THIS_MODEL_A_QUADBIKE

```c
// 0x39DAC362EE65FA28 0xC1625277
BOOL IS_THIS_MODEL_A_QUADBIKE(Hash model);
```

Returns whether the specified model is a quad bike (an ATV such as the Blazer).

## Parameters

* **model**: The model hash to check.

## Return value

True if the model is a quad bike, false otherwise.

## Examples

```lua
local model = GetHashKey("blazer")
if IsThisModelAQuadbike(model) then
    print("This model is a quad bike")
end
```

```js
const model = GetHashKey("blazer");
if (IsThisModelAQuadbike(model)) {
    console.log("This model is a quad bike");
}
```

```cs
Hash model = GetHashKey("blazer");
if (IsThisModelAQuadbike(model))
{
    Debug.WriteLine("This model is a quad bike");
}
```
