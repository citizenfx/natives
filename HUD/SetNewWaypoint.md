---
ns: HUD
---

## SET_NEW_WAYPOINT

```c
// 0xFE43368D2AA4F2FC 0x8444E1F0
void SET_NEW_WAYPOINT(float x, float y);
```
Places the map waypoint at the given world coordinates, replacing any existing waypoint.

## Parameters

* **x**: The X world coordinate of the waypoint.
* **y**: The Y world coordinate of the waypoint.

## Examples

```lua
-- Place a waypoint at these world coordinates
SetNewWaypoint(200.0, 200.0)
```

```js
// Place a waypoint at these world coordinates
SetNewWaypoint(200.0, 200.0);
```

```cs
// Place a waypoint at these world coordinates
SetNewWaypoint(200.0f, 200.0f);
```
