const Combat = {

    // =====================================
    // PLAYER AND ENEMY DAMAGE CALCULATION
    // =====================================

    damage(
        attacker,
        defender,
        action,
        weapon,
        armour,
        defending = false
    ) {

        // Dexterity improves the chance to hit.
        const dexterityBonus = (attacker.dexterity || 0) / 500;

        // Luck provides a small accuracy bonus.
        const luckBonus = (attacker.luck || 0) / 1000;

        let hitChance = weapon.accuracy
            + dexterityBonus
            + luckBonus;

        if (action === "quick") {
            hitChance += 0.08;
        }

        if (action === "heavy") {
            hitChance -= 0.18;
        }

        hitChance = Math.max(
            0.25,
            Math.min(0.96, hitChance)
        );

        // Check whether the attack misses.
        if (Math.random() > hitChance) {
            return {
                damage: 0,
                critical: false,
                miss: true
            };
        }

        // Determine attack multiplier.
        let multiplier = 1;

        if (action === "heavy") {
            multiplier = 1.75;
        }

        if (action === "special") {
            multiplier = 1.45;
        }

        // Luck improves critical hit probability.
        const criticalChance = Math.min(
            0.35,
            0.12 + (attacker.luck || 0) / 500
        );

        const critical = Math.random() < criticalChance;

        // Calculate raw damage.
        const rawDamage =
            ((attacker.strength || attacker.attack || 0) + weapon.damage)
            * multiplier
            * (critical ? 1.65 : 1);

        // Calculate defender protection.
        const mitigation =
            (defender.defence || 0)
            + armour.defence
            + (defending ? 18 : 0);

        const damage = Math.max(
            4,
            Math.round(rawDamage - mitigation * 0.62)
        );

        return {
            damage,
            critical,
            miss: false
        };
    },


    // =====================================
    // ENEMY TURN
    // =====================================

    enemyAction(
        enemy,
        player,
        playerArmour,
        defending = false
    ) {

        // Dexterity gives the player a chance to evade.
        const dodgeChance = Math.min(
            0.35,
            (player.dexterity || 0) / 400
        );

        if (Math.random() < dodgeChance) {
            return {
                damage: 0,
                heavy: false,
                dodged: true
            };
        }

        // Enemy has a chance to perform a heavy attack.
        const heavy = Math.random() < 0.28;

        const attackStrength =
            (enemy.strength || enemy.attack || 0);

        const rawDamage =
            attackStrength * (heavy ? 1.55 : 1)
            + Math.floor(Math.random() * 8);

        // Apply player's defence and armour.
        const mitigation =
            (player.defence || 0)
            + playerArmour.defence
            + (defending ? 18 : 0);

        const damage = Math.max(
            3,
            Math.round(rawDamage - mitigation * 0.55)
        );

        return {
            damage,
            heavy,
            dodged: false
        };
    }

};
