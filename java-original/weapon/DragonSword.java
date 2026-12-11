
package weapon;
import warrior.DragonWarrior;
import armour.DragonArmour;

public class DragonSword extends DragonWeapon {
    private int baseDamage = 50;
    private int dexterityCost = 10;

    public DragonSword() {
        super();
        setBaseDamage(baseDamage);
        setDexterityCost(dexterityCost);
        setType("Sword");
    } // constructor

    public int strike(DragonWarrior player, DragonArmour armour, int attackChoice) {
        int damage = 0;
        int hitChance = 50; // just to start!
        int roll = randNum.nextInt(100) + 1; // 1 - 100
        int finalHitChance = 
            hitChance + (this.dexterityCost - player.getDexterity() / 10) 
            + (armour.getDexterityCost() / 10) + (attackChoice * 2);

        if(roll >= (finalHitChance)) {
            damage = this.baseDamage + (player.getStrength() / 12) + randNum.nextInt(5);
        }
        else {
            damage = 0;
        }
        return damage;
    } // strike()

} // class