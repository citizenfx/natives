---
ns: SYSTEM
---

## WAIT

```c
// 0x4EDE34FBADD967A6 0x7715C03B
void WAIT(int ms);
```

Suspends the current script for the given number of milliseconds, allowing other game scripts to run.

> Note: This native does not work correctly when invoked directly from the JavaScript or C# runtimes. In JavaScript, define and `await` a helper such as `const Delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))`. In C#, use `await BaseScript.Delay(ms)` inside an `async Task` method. In Lua, `Wait` is an alias for `Citizen.Wait`, which yields the current coroutine and shadows this native.

## Parameters

* **ms**: The number of milliseconds to suspend execution for.

## Examples

```lua
-- Wait for one second before continuing
Wait(1000)
```

```js
const Delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

(async () => {
    // Wait for one second before continuing
    await Delay(1000);
})();
```

```cs
async Task WaitOneSecond()
{
    // Wait for one second before continuing
    await Delay(1000);
}
```
