// --------------------------------------------------
// GAME SETUP
// --------------------------------------------------

const screens = [
    "select-screen",
    "battle-screen",
    "result-screen"
];

function $(id) {
    return document.getElementById(id);
}

let selectedClass = null;
let state = null;

let soundOn = false;
const audioManager = new AudioManager();

let enemyTimer = null;


// --------------------------------------------------
// SCREEN MANAGEMENT
// --------------------------------------------------

function showScreen(screenId) {

    screens.forEach(id => {
        const screen = $(id);

        if (screen) {
            screen.classList.toggle(
                "hidden",
                id !== screenId
            );
        }
    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// --------------------------------------------------
// SOUND EFFECTS
// --------------------------------------------------

function playTone(
    frequency = 220,
    duration = 0.12,
    type = "sine"
) {

    if (!soundOn) {
        return;
    }

    audioManager.tone(frequency, duration, type);

}


// --------------------------------------------------
// CHARACTER SELECTION
// --------------------------------------------------

function renderClasses() {

    const classGrid = $("class-grid");

    classGrid.innerHTML = Object.entries(WARRIORS)
        .map(([key, warrior]) => {

            return `
                <button
                    class="class-card ${
                        selectedClass === key ? "selected" : ""
                    }"
                    data-class="${key}"
                    aria-pressed="${selectedClass === key}"
                >

                    <div class="class-icon">
                        ${warrior.icon}
                    </div>

                    <h3>${warrior.name}</h3>

                    <p>${warrior.description}</p>

                    <span class="role">
                        ${warrior.role}
                    </span>

                    <div class="class-stats">
                        <span>HP: ${warrior.maxHealth}</span>
                        <span>STR: ${warrior.strength ?? warrior.attack}</span>
                        <span>DEX: ${warrior.dexterity}</span>
                        <span>LUCK: ${warrior.luck}</span>
                    </div>

                </button>
            `;

        })
        .join("");

    document.querySelectorAll("[data-class]").forEach(button => {

        button.addEventListener("click", () => {

            selectedClass = button.dataset.class;

            classGrid.querySelectorAll("[data-class]").forEach(card => {
                const selected = card === button;
                card.classList.toggle("selected", selected);
                card.setAttribute("aria-pressed", String(selected));
            });

            $("start-battle").disabled = false;

            playTone(330, 0.1);

        });

    });

}


// --------------------------------------------------
// START A NEW BATTLE
// --------------------------------------------------

function beginBattle() {

    if (!selectedClass) {
        return;
    }

    const warriorData = WARRIORS[selectedClass];

    const weaponData = WEAPONS[$("weapon-select").value];

    const armourData = ARMOUR[$("armour-select").value];

    if (!weaponData || !armourData) {
        return;
    }

    // Create equipment objects
    const weapon = new Weapon(weaponData);

    const armour = new Armour(armourData);

    // Create the player character
    const player = new Warrior(
        warriorData,
        weapon,
        armour
    );

    // Create the first enemy
    const enemy = new Enemy(ENEMIES[0]);

    // Reset battle state
    state = {

        player: player,

        enemy: enemy,

        weapon: weapon,

        armour: armour,

        enemyIndex: 0,

        round: 1,

        potions: 2,

        gold: 0,

        xp: 0,

        defending: false,

        specialReadyRound: 1,

        finished: false,

        turn: "player"

    };

    $("battle-title").textContent = "The Forgotten Wilds";

    $("battle-log").innerHTML = "";

    log(
        "Your boots crunch across the scorched earth. An enemy emerges from the smoke."
    );

    renderBattle();

    showScreen("battle-screen");
    $("battle-title").focus({ preventScroll: true });

    playTone(260, 0.2);

}


// --------------------------------------------------
// BATTLE LOG
// --------------------------------------------------

function log(message, type = "") {

    const battleLog = $("battle-log");

    const paragraph = document.createElement("p");

    paragraph.textContent = message;

    if (type) {
        paragraph.className = type;
    }

    battleLog.prepend(paragraph);

}


// --------------------------------------------------
// HEALTH BAR
// --------------------------------------------------

function updateHealth(prefix, character) {

    const healthText = $(`${prefix}-health-text`);

    const healthBar = $(`${prefix}-health-bar`);

    const currentHealth = Math.max(0, character.health);

    const percentage = (
        currentHealth / character.maxHealth
    ) * 100;

    if (healthText) {

        healthText.textContent =
            `${currentHealth} / ${character.maxHealth}`;

    }

    if (healthBar) {

        healthBar.style.width = `${percentage}%`;

    }

}


// --------------------------------------------------
// CHARACTER STAT BARS
// --------------------------------------------------

function updateStat(prefix, stat, value, maximum = 100) {

    const statText = $(`${prefix}-${stat}-text`);

    const statBar = $(`${prefix}-${stat}-bar`);

    const percentage = Math.max(
        0,
        Math.min(100, (value / maximum) * 100)
    );

    if (statText) {
        statText.textContent = value;
    }

    if (statBar) {
        statBar.style.width = `${percentage}%`;
    }

}


// --------------------------------------------------
// DISPLAY ALL CHARACTER STATS
// --------------------------------------------------

function renderCharacterStats(prefix, character) {

    updateHealth(prefix, character);

    updateStat(
        prefix,
        "strength",
        character.strength,
        STAT_LIMITS?.strength ?? 100
    );

    updateStat(
        prefix,
        "dexterity",
        character.dexterity,
        STAT_LIMITS?.dexterity ?? 100
    );

    updateStat(
        prefix,
        "luck",
        character.luck,
        STAT_LIMITS?.luck ?? 100
    );

}


// --------------------------------------------------
// UPDATE BATTLE SCREEN
// --------------------------------------------------

function renderBattle() {

    if (!state) {
        return;
    }

    const player = state.player;
    const enemy = state.enemy;

    // Player information
    $("player-avatar").textContent = player.icon;

    $("player-name").textContent = player.name;

    $("player-attack").textContent =
        player.getAttackPower();

    $("player-defence").textContent =
        player.defence + player.armour.defence;

    renderCharacterStats("player", player);


    // Enemy information
    $("enemy-avatar").textContent = enemy.icon;

    $("enemy-name").textContent = enemy.name;

    $("enemy-attack").textContent =
        enemy.strength;

    $("enemy-threat").textContent =
        state.enemyIndex === 2
            ? "BOSS"
            : state.enemyIndex === 1
                ? "II"
                : "I";

    renderCharacterStats("enemy", enemy);


    // Battle information
    $("round-number").textContent = state.round;

    $("potion-count").textContent =
        `${state.potions} remaining`;

    $("equipment-label").textContent =
        `${state.weapon.name} · ${state.armour.name}`;

    $("gold-count").textContent = state.gold;

    $("xp-count").textContent = state.xp;


    $("turn-indicator").textContent = {
        player: "YOUR TURN",
        enemy: "ENEMY TURN",
        finished: "BATTLE OVER"
    }[state.turn];

    $("special-name").textContent = player.special;
    const recharge = Math.max(0, state.specialReadyRound - state.round);
    $("special-hint").textContent = recharge > 0
        ? `Ready in ${recharge} turn${recharge === 1 ? "" : "s"}`
        : player.freezesEnemy
            ? "Skip the enemy’s next turn on hit"
            : "Unleash your warrior’s special attack";

    // Action buttons
    document.querySelectorAll("[data-action]").forEach(button => {

        const action = button.dataset.action;

        button.disabled =
            state.finished ||
            state.turn !== "player" ||
            (action === "potion" && state.potions <= 0) ||
            (action === "special" && recharge > 0);

    });

}


// --------------------------------------------------
// PLAYER ACTIONS
// --------------------------------------------------

function playerAction(action) {

    if (!state || state.finished) {
        return;
    }

    if (state.turn !== "player") {
        return;
    }


    // HEALING POTION
    if (action === "potion") {

        if (state.potions <= 0) {
            return;
        }

        const healed = state.player.heal(38);

        if (healed <= 0) {

            log("Your health is already full.");

            return;

        }

        state.potions--;

        log(
            `You drink a healing potion and recover ${healed} health.`,
            "good"
        );

        playTone(540, 0.2);

        renderBattle();

        enemyTurn();

        return;

    }


    // DEFEND
    if (action === "defend") {

        state.defending = true;

        log(
            "You brace behind your armour. Incoming damage will be reduced.",
            "good"
        );

        playTone(180, 0.12);

        enemyTurn();

        return;

    }


    if (action === "special") {
        if (state.round < state.specialReadyRound) {
            return;
        }
        state.specialReadyRound = state.round + 3;
    }

    // PLAYER ATTACK
    const result = Combat.damage(
        state.player,
        state.enemy,
        action,
        state.weapon,
        state.armour
    );


    if (result.miss) {

        log("Your attack misses!", "bad");

    } else {

        state.enemy.takeDamage(result.damage);

        const attackName =
            action === "heavy"
                ? "Heavy strike"
                : action === "special"
                    ? state.player.special
                    : "Quick attack";

        log(
            `${attackName} deals ${result.damage} damage${
                result.critical ? " — CRITICAL HIT!" : ""
            }.`,
            "good"
        );

        playTone(
            result.critical ? 660 : 300,
            0.14,
            result.critical ? "triangle" : "sawtooth"
        );

    }

    renderBattle();


    // Check whether the enemy has been defeated
    if (!state.enemy.isAlive()) {

        winEncounter();

        return;

    }

    if (action === "special" && state.player.freezesEnemy && !result.miss) {
        log(`${state.enemy.name} is frozen and misses its turn!`, "good");
        state.round++;
        renderBattle();
        return;
    }

    enemyTurn();

}


// --------------------------------------------------
// ENEMY TURN
// --------------------------------------------------

function enemyTurn() {

    if (!state || state.finished) {
        return;
    }

    state.turn = "enemy";

    renderBattle();

    enemyTimer = setTimeout(() => {
        enemyTimer = null;

        if (!state || state.finished) {
            return;
        }

        const result = Combat.enemyAction(
            state.enemy,
            state.player,
            state.armour,
            state.defending
        );

        state.defending = false;


        if (result.dodged) {

            log(
                `${state.player.name} dodges the enemy attack!`,
                "good"
            );

        } else {

            state.player.takeDamage(result.damage);

            log(
                `${state.enemy.name} uses ${
                    result.heavy ? "a crushing blow" : "an attack"
                } for ${result.damage} damage.`,
                "bad"
            );

            playTone(110, 0.22, "sawtooth");

        }

        state.round++;


        // Check whether player has been defeated
        if (!state.player.isAlive()) {

            renderBattle();

            finish(false);

            return;

        }

        state.turn = "player";

        renderBattle();

    }, 650);

}


// --------------------------------------------------
// ENEMY DEFEATED
// --------------------------------------------------

function winEncounter() {

    const defeated = state.enemy;

    state.gold += defeated.gold;

    state.xp += defeated.xp;


    // Final boss defeated
    if (state.enemyIndex === ENEMIES.length - 1) {

        finish(true);

        return;

    }


    log(
        `${defeated.name} falls. +${defeated.gold} gold and +${defeated.xp} XP.`,
        "good"
    );


    // Move to next enemy
    state.enemyIndex++;

    const nextEnemy = ENEMIES[state.enemyIndex];

    state.enemy = new Enemy(nextEnemy);


    // Small health recovery
    const recovered = state.player.heal(18);

    state.round++;

    $("battle-title").textContent =
        state.enemyIndex === 2
            ? "The Dragon's Lair"
            : "Deeper into the Wilds";

    log(
        `A new enemy approaches: ${nextEnemy.name}. You recover ${recovered} health.`
    );

    state.turn = "player";


    renderBattle();

}


// --------------------------------------------------
// END GAME
// --------------------------------------------------

function finish(victory) {

    state.finished = true;

    state.turn = "finished";

    const finalGold =
        state.gold + (victory ? 100 : 10);

    const finalXp =
        state.xp + (victory ? 120 : 0);


    $("result-symbol").textContent =
        victory ? "♛" : "☠";

    $("result-title").textContent =
        victory ? "VICTORY" : "DEFEAT";

    $("result-title").style.color =
        victory ? "var(--gold)" : "#d46b54";

    $("result-message").textContent =
        victory
            ? "The dragon has fallen. The kingdom may rise again."
            : "Your strength failed this day. The realm remains in darkness.";

    $("reward-gold").textContent = `+${finalGold}`;

    $("reward-xp").textContent = `+${finalXp}`;

    renderBattle();

    showScreen("result-screen");

    playTone(
        victory ? 480 : 90,
        0.5,
        "triangle"
    );

}


// --------------------------------------------------
// RESTART GAME
// --------------------------------------------------

function restart() {

    if (enemyTimer) {

        clearTimeout(enemyTimer);

        enemyTimer = null;

    }

    state = null;

    selectedClass = null;

    renderClasses();

    $("start-battle").disabled = true;

    showScreen("select-screen");

}


// --------------------------------------------------
// EVENT LISTENERS
// --------------------------------------------------

// Start battle
$("start-battle").addEventListener(
    "click",
    beginBattle
);


// Battle action buttons
document.querySelectorAll("[data-action]").forEach(button => {

    button.addEventListener("click", () => {

        playerAction(button.dataset.action);

    });

});


// Replay
$("play-again").addEventListener(
    "click",
    restart
);


// Change warrior
$("change-warrior").addEventListener(
    "click",
    restart
);


// Sound toggle
const soundToggle = $("sound-toggle");

function renderSoundToggle() {
    soundToggle.textContent = soundOn ? "Music on" : "Music off";
    soundToggle.setAttribute("aria-pressed", String(soundOn));
    soundToggle.classList.toggle("sound-on", soundOn);
}

soundToggle.addEventListener("click", async () => {
    soundOn = !soundOn;
    renderSoundToggle();

    if (!soundOn) {
        audioManager.stop();
        return;
    }

    try {
        await audioManager.start();
        playTone(440, 0.15);
    } catch (error) {
        soundOn = false;
        renderSoundToggle();
        console.warn("Audio unavailable:", error);
    }
});

renderClasses();
