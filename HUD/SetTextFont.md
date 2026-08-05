---
ns: HUD
---

## SET_TEXT_FONT

```c
// 0x66E0276CC5F6B9DA 0x80BC530D
void SET_TEXT_FONT(int fontType);
```

```c
enum eTextFonts
{
    FONT_STANDARD = 0,
    FONT_CURSIVE = 1,
    FONT_ROCKSTAR_TAG = 2,
    FONT_LEADERBOAR0D = 3,
    FONT_CONDENSED = 4,
    FONT_STYLE_FIXED_WIDTH_NUMBERS = 5,
    FONT_CONDENSED_NOT_GAMERNAME = 6,
    FONT_STYLE_PRICEDOWN = 7,
    FONT_STYLE_TAXI = 8,
}
```

## Parameters

* **fontType**: 
