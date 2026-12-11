
package weapon;

import warrior.DragonWarrior;
import armour.DragonArmour;

public class DragonAxe extends DragonWeapon {
    private int baseDamage = 140;
    private int dexterityCost = 25;

    public DragonAxe() {
        super();
        setBaseDamage(baseDamage);
        setDexterityCost(dexterityCost);
        setType("Axe");
    } // constructor

    public int strike(DragonWarrior player, DragonArmour armour, int attackChoice) {
        int damage = 0;
        int hitChance = 59; // just to start!
        int roll = randNum.nextInt(94) + 1; // 1 - 95
        int finalHitChance = 
            hitChance + (this.dexterityCost - player.getDexterity() / 10) 
            + (armour.getDexterityCost() / 10) + (attackChoice * 2);

        if(roll >= (finalHitChance)) {
            damage = this.baseDamage + (player.getStrength() / 8) + randNum.nextInt(20);
        }
        else {
            damage = 0;
        }
        return damage;
    } // strike()

} // class