---
ns: HUD
---

## ACTIVATE_FRONTEND_MENU

```c
// 0xEF01D36B9C9D0C7B 0x01D83872
void ACTIVATE_FRONTEND_MENU(Hash menuhash, BOOL togglePause, int component);
```

Activates a frontend (pause) menu. The menu is identified by the hash of its name, for example `GetHashKey("fe_menu_version_corona_lobby")`.

Known menu names:

- `fe_menu_version_sp_pause`
- `fe_menu_version_mp_pause`
- `fe_menu_version_creator_pause`
- `fe_menu_version_cutscene_pause`
- `fe_menu_version_savegame`
- `fe_menu_version_pre_lobby`
- `fe_menu_version_lobby`
- `fe_menu_version_mp_character_select`
- `fe_menu_version_mp_character_creation`
- `fe_menu_version_empty`
- `fe_menu_version_empty_no_background`
- `fe_menu_version_text_selection`
- `fe_menu_version_corona`
- `fe_menu_version_corona_lobby`
- `fe_menu_version_corona_joined_players`
- `fe_menu_version_corona_invite_players`
- `fe_menu_version_corona_invite_friends`
- `fe_menu_version_corona_invite_crews`
- `fe_menu_version_corona_invite_matched_players`
- `fe_menu_version_corona_invite_last_job_players`
- `fe_menu_version_corona_race`
- `fe_menu_version_corona_betting`
- `fe_menu_version_joining_screen`
- `fe_menu_version_landing_menu`
- `fe_menu_version_landing_keymapping_menu`

## Parameters

* **menuhash**: The hash of the frontend menu to activate, e.g. `GetHashKey("fe_menu_version_corona_lobby")`.
* **togglePause**: Whether to pause the game while the menu is open. Pass `true` to pause the game, `false` to keep it running.
* **component**: The menu component (tab) index to open, or `-1` to open the default view (the map).

## Examples

```lua
ActivateFrontendMenu(GetHashKey("fe_menu_version_corona_lobby"), false, -1)
```

```js
ActivateFrontendMenu(GetHashKey("fe_menu_version_corona_lobby"), false, -1);
```

```cs
ActivateFrontendMenu(GetHashKey("fe_menu_version_corona_lobby"), false, -1);
```
