# Dragon Wars

Dragon Wars is my Warsim Evolved project for Java Assignment 4. It takes the warriors and equipment from my Java Assignment 3 console game and puts them into a browser campaign with three encounters.

## Start a campaign

Open `game/index.html` directly in Chrome or with VS Code Live Server. Choose a warrior, a weapon, and armour. Use the music button in the top bar to turn on the arcade soundtrack and sound effects.

## Choose a warrior

| Warrior | Style | Special |
| --- | --- | --- |
| Dragon Knight | Balanced fighter with high defence | Shieldbreaker |
| Dragon Orc | High health and strength | Savage Fury |
| Ice Dragon | High dexterity and luck | Freeze |

## Take your turn

Quick Attack favours accuracy. Heavy Strike trades accuracy for damage. Defend reduces damage from the next enemy hit. Healing Potion restores up to 38 health, and each campaign starts with two potions. Using a special starts a two-turn recharge. If Freeze hits an enemy that survives, that enemy skips its next turn. A miss gives the enemy its usual turn.

Defeating an enemy grants gold and XP. Surviving the Ashen Wyrmling and Doom Orc opens the final encounter with the Ember Drake. Defeat the drake to win, or select **Play Again** after a result to start a new campaign.

## Source code

`game/` holds the web adaptation. `java-original/` contains the original Assignment 3 Java source. The repository README describes the project structure and development iterations.
