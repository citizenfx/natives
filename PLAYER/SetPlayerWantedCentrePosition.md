---
ns: PLAYER
---

## SET_PLAYER_WANTED_CENTRE_POSITION

```c
// 0x520E541A97A13354 0xF261633A
void SET_PLAYER_WANTED_CENTRE_POSITION(Player player, cs_type(float) Vector3* position, cs_type(float) BOOL p2, cs_type(float) BOOL p3);
```

```
# Predominant call signatures  
PLAYER::SET_PLAYER_WANTED_CENTRE_POSITION(PLAYER::PLAYER_ID(), ENTITY::GET_ENTITY_COORDS(PLAYER::PLAYER_PED_ID(), 1));  
# Parameter value ranges  
P0: PLAYER::PLAYER_ID()  
P1: ENTITY::GET_ENTITY_COORDS(PLAYER::PLAYER_PED_ID(), 1)  
P2: Not set by any call  
```

## Parameters

* **player**: 
* **position**: 
* **p2**: 
* **p3**: 
