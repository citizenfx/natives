---
ns: HUD
aliases: ["_SET_TEXT_COMPONENT_FORMAT"]
---

## BEGIN_TEXT_COMMAND_DISPLAY_HELP

```c
// 0x8509B634FBE7DA11 0xB245FC10
void BEGIN_TEXT_COMMAND_DISPLAY_HELP(char* inputType);
```

Begins a help-text command using the specified GXT text entry. Render the result with [END_TEXT_COMMAND_DISPLAY_HELP](#_0x238FFE5C7B0498A6).

## Parameters

* **inputType**: The GXT text entry (label) to display.

## Examples

```lua
AddTextEntry('HelpMsg', 'Press ~INPUT_CONTEXT~ to do something.')
BeginTextCommandDisplayHelp('HelpMsg')
EndTextCommandDisplayHelp(0, false, true, -1)
```

```js
AddTextEntry('HelpMsg', 'Press ~INPUT_CONTEXT~ to do something.');
BeginTextCommandDisplayHelp('HelpMsg');
EndTextCommandDisplayHelp(0, false, true, -1);
```

```cs
AddTextEntry("HelpMsg", "Press ~INPUT_CONTEXT~ to do something.");
BeginTextCommandDisplayHelp("HelpMsg");
EndTextCommandDisplayHelp(0, false, true, -1);
```
