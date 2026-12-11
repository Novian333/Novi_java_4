# DOOM 1.0 — Dragon Wars

**Novi_java_4 · Warsim Evolved**

Choose a warrior and face three enemies in a turn-based battle through the Forgotten Wilds. Defeat the Ember Drake to win the campaign. The web game adapts my Java Assignment 3 console project.

## Play locally

Extract the ZIP before opening the game. Open `game/index.html` directly in Chrome or use VS Code Live Server.

1. Choose the Dragon Knight, Dragon Orc, or Ice Dragon.
2. Equip one weapon and one set of armour.
3. Attack, defend, use a warrior special, or spend a healing potion. The enemy responds after each eligible action.
4. Use the music button in the top bar to enable the arcade soundtrack and sound effects.

Ice Dragon's **Freeze** skips one enemy turn when it hits a surviving enemy. After any special attempt, take two other turns to recharge it.

## Project files

| Path | Contents |
| --- | --- |
| `game/index.html` | Loadout, battle, and result screens |
| `game/css/app.css` | Responsive layout, character graphics, and stat bars |
| `game/js/app.js` | Screen transitions, turn handling, and event listeners |
| `game/js/data.js` | Warrior, equipment, and enemy stats |
| `game/js/combat.js` | Hit, dodge, critical-hit, and damage calculations |
| `game/js/classes/` | Fighter, equipment, and audio classes |
| `java-original/` | Original Java Assignment 3 source |
| `wiki/Home.md` | Source for the GitHub Wiki home page |

## Development iterations

- Adapted the Java character, weapon, and armour choices into a browser loadout screen.
- Added a battle display showing both fighters, stat bars, enemy turns, rewards, and replay.
- Repaired the JavaScript module structure and restored the missing character and equipment classes.
- Added warrior specials and tested Ice Dragon's Freeze on a hit and a miss.
- Added an optional arcade-style soundtrack and verified that the music toggle stops it.


## 🎮 Play Dragon Wars Online

[▶ Play DOOM 1.0 — Dragon Wars](https://novian333.github.io/warsim-battle/)

Play directly in your browser without downloading
or installing any software.
 Thank you for playing.
