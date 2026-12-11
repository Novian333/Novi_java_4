
package weapon;

import warrior.DragonWarrior;
import armour.DragonArmour;

public class DragonSpear extends DragonWeapon {
    private int baseDamage = 75;
    private int dexterityCost = 15;

    public DragonSpear() {
        super();
        setBaseDamage(baseDamage);
        setDexterityCost(dexterityCost);
        setType("Spear");
    } // constructor

    public int strike(DragonWarrior player, DragonArmour armour, int attackChoice) {
        int damage = 0;
        int hitChance = 54; // just to start!
        int roll = randNum.nextInt(97) + 1; // 1 - 98
        int finalHitChance = 
            hitChance + (this.dexterityCost - player.getDexterity() / 10) 
            + (armour.getDexterityCost() / 10) + (attackChoice * 2);

        if(roll >= (finalHitChance)) {
            damage = this.baseDamage + (player.getStrength() / 10) + randNum.nextInt(15);
        }
        else {
            damage = 0;
        }
        return damage;
    } // strike()

} // class