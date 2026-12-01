# Contributing

Don't add unnecessary documentation. Less is more.

## Content

- No rebalancing of the vanilla game. Content must feel like an addition to vanilla gameplay.
- Keep video memory usage low. Reuse existing game or shared textures where possible; avoid adding new textures unnecessarily.
- Preserve savegame compatibility: do not remove GUIDs. Provide upgrade paths for rebalanced mod content.

## Release format

- Release City Variations and shared mods together. Keep shared versions independent.
- Tag and release title: `v<Version>`, matching `modinfo.json` (e.g. `v1.2.6`).
- Description: short, factual change notes. Use one sentence for a single change or bullets for multiple changes.
- State player-visible changes and any required player action.
