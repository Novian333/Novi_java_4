class Warrior extends Fighter {
    constructor(data, weapon, armour) {
        super(data);
        this.weapon = weapon;
        this.armour = armour;
        this.dexterity += armour.dexterity;
    }

    getAttackPower() {
        return this.strength + this.weapon.damage;
    }

    heal(amount) {
        const previousHealth = this.health;
        this.health = Math.min(this.maxHealth, previousHealth + amount);
        return this.health - previousHealth;
    }
}
