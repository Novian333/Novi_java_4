class Fighter {
    constructor(data) {
        Object.assign(this, data);
        this.health = this.maxHealth;
    }

    isAlive() {
        return this.health > 0;
    }

    takeDamage(damage) {
        this.health = Math.max(0, this.health - damage);
    }
}
