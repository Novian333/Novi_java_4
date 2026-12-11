# Code and naming guide

- Use `PascalCase` for Java classes and `camelCase` for Java methods and JavaScript functions/variables.
- Use uppercase names for shared JavaScript data constants such as `WARRIORS`, `WEAPONS` and `ARMOUR`.
- Keep HTML in `game/index.html`, styling in `game/css/app.css`, and game logic in `game/js/`.
- Keep data definitions (`data.js`), combat calculations (`combat.js`) and interface/game flow (`app.js`) separate.
- Prefer descriptive names such as `playerAction`, `enemyTurn`, `renderBattle` and `finish` over unclear abbreviations.
- Keep the original Java source in `java-original/`; make browser-game changes in `game/` so the source reference remains intact.
