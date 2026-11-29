# Jakob's City Variations

Add more variety to your cities with skins, variations and non-gameplay changing buildings.

![](./doc/city-variations.jpg)

## Download and Description

You can add the mod to an existing save game without any drawbacks.

- Download: [Mod.io](https://mod.io/g/anno-1800/m/jakob-city-variations) or [GitHub releases](https://github.com/jakobharder/anno1800-city-variations/releases)
- Description: [README](./mods/addon-city-variations/README.md)
- Changelog: [Changelog](./mods/addon-city-variations/README.md#changes)

## Content

### Buildings

- Small Hotel OW, 4 variants and many skins
- Small Hotel NW, if played with [New World Tourism](https://github.com/anno-mods/New-World-Tourism)
- Small Post Office

- 3x3 Department, Furniture and Drug Store
- 3x3 Store Warehouse (+ skins for all mall types)
- 3x3 Ornamental mall (+ skins for all mall types)
- 3x3 Restaurant, Cafe and Bar

### Skins

- Town hall:
  adds 3 red brick town halls, the "new town hall" and two smaller town hall skyscrapers.
- Guild house: higher guild house with 2 color skins
- Residences:
  skins for normal and diagonal residences.
  Use less video memory for better performance than the Colour Collection, but is mostly only roof changes.
- Hotel, also in the NW if played with [New World Tourism](https://github.com/anno-mods/New-World-Tourism)
- Factory variants:
  adds Shift+V variations to vanilla production buildings.

### Ornaments

- Diagonal enclosed greenery on plaza and stone pavement
- Skins with diagonal and other corner variations for fences and park paths

## Diagonal Residences

Diagonal Residences is maintained and released from [anno1800-diagonal-residences](https://github.com/jakobharder/anno1800-diagonal-residences).
Diagonal ornaments remain in this repository and are bundled by both mods.

## `Improved Streets (Jakob)`

![](./doc/improved-streets.jpg)

Replaces railroads and NW streets with more fitting textures.

### Textures

- More sandy NW stone street
- Wider railway texture to fit both cities and rural areas

## `Improved Poles (Jakob)`

![](./doc/electric-wires.jpg)

Replaces electric wires and poles with lighter, less distracting models.

## Build and Modify Yourself

The mods are made with the [Modding Tools for Anno](https://marketplace.visualstudio.com/items?itemName=JakobHarder.anno-modding-tools) extension for [VS Code](https://code.visualstudio.com/).
Install the plugin, open a mod folder and press `F1` and choose `Build Anno Mod`.

## Translations

I appreciate feedback if you encounter wrong or missing translations.
Easiest way to contact is @jakob in the modding discord (or Annoverse).

## Credits

- Taubenangriff, Lordys, Drakkam for sharing some graphic assets
- Kurila for improvements on compact UI, shared products and extra goods
- m_belonosov, redzmey1, DrD_AVEL for Russian translations
- MSHS for Korean translations
- Tonton Yip, Petritant, Water for French translations
- HeroOfOlympus, Aveneger432 for Polish translations
- darknesswei for Chinese translation
- mfuegar for Spanish translations

## Standalone diagonal ornaments

Ornament sources live in `sub/diagonal-ornaments-jakob`.
Run `npm ci`, `npm run build:ornaments`, and `npm run package` on Windows to build a standalone ZIP.
Push a `diagonal-ornaments-v<Version>` tag matching its modinfo version to create a draft ornaments release.
Publish that release before updating the pinned bundle URL in Diagonal Residences.
