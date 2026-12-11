// =============================================
// DOOM 1.0 - DRAGON WARS
// GAME DATA
// Adapted from Java Assignment #3
// =============================================


// =============================================
// 1. WARRIOR CHARACTER DATA
// =============================================

const WARRIORS = {

    knight: {
        name: "Dragon Knight",
        icon: "⚔",
        role: "BALANCED FIGHTER",

        description:
            "A disciplined defender with balanced strength and resilience.",

        maxHealth: 120,
        strength: 22,
        attack: 22,
        defence: 14,
        dexterity: 65,
        luck: 55,

        special: "Shieldbreaker"
    },

    orc: {
        name: "Dragon Orc",
        icon: "🪓",
        role: "HEAVY DAMAGE",

        description:
            "A brutal close-range fighter who hits hard and keeps pushing.",

        maxHealth: 135,
        strength: 28,
        attack: 28,
        defence: 9,
        dexterity: 40,
        luck: 35,

        special: "Savage Fury"
    },

    ice: {
        name: "Ice Dragon",
        icon: "❄",
        role: "AGILE STRIKER",

        description:
            "A swift frost warrior who relies on precision and elemental power.",

        maxHealth: 105,
        strength: 25,
        attack: 25,
        defence: 11,
        dexterity: 85,
        luck: 70,

        special: "Freeze",
        freezesEnemy: true
    }

};


// =============================================
// 2. WEAPON DATA
// =============================================

const WEAPONS = {

    sword: {
        name: "Dragon Sword",
        damage: 18,
        accuracy: 0.88
    },

    spear: {
        name: "Dragon Spear",
        damage: 23,
        accuracy: 0.78
    },

    axe: {
        name: "Dragon Axe",
        damage: 31,
        accuracy: 0.67
    }

};


// =============================================
// 3. ARMOUR DATA
// =============================================

const ARMOUR = {

    leather: {
        name: "Dragon Leather",
        defence: 7,
        dexterity: 2
    },

    chainmail: {
        name: "Dragon Chainmail",
        defence: 12,
        dexterity: 0
    },

    plate: {
        name: "Dragon Platemail",
        defence: 18,
        dexterity: -2
    }

};


// =============================================
// 4. ENEMY DATA
// =============================================

const ENEMIES = [

    {
        name: "Ashen Wyrmling",
        icon: "🐉",

        maxHealth: 88,
        strength: 16,
        attack: 16,
        defence: 5,
        dexterity: 45,
        luck: 25,

        xp: 35,
        gold: 20
    },

    {
        name: "Doom Orc",
        icon: "👹",

        maxHealth: 112,
        strength: 20,
        attack: 20,
        defence: 7,
        dexterity: 50,
        luck: 35,

        xp: 45,
        gold: 28
    },

    {
        name: "The Ember Drake",
        icon: "🐲",

        maxHealth: 155,
        strength: 25,
        attack: 25,
        defence: 10,
        dexterity: 70,
        luck: 55,

        xp: 75,
        gold: 55
    }

];


// =============================================
// 5. STATISTIC DISPLAY SETTINGS
// =============================================

const STAT_LIMITS = {

    health: 200,
    strength: 100,
    dexterity: 100,
    luck: 100

};
