
package weapon;
import warrior.*;
import armour.*;
import java.util.Random;

public abstract class DragonWeapon {
    protected String type;
    protected int baseDamage;
    protected int dexterityCost;
    protected Random randNum = new Random();

    public DragonWeapon() {};

    //===============>>
    //== getters ==>>
    public String getType() {
        return this.type;
    } // getType
    
    public int getBaseDamage() {
        return this.baseDamage;
    } // getBaseDamage()

    public int getDexterityCost() {
        return this.dexterityCost;
    } // getDexterityCost()

    // polymorphic example
    public abstract int strike(DragonWarrior player, DragonArmour armour, int attackChoice); // strike()

    //===============>>
    //== setters ==>>
    public void setType(String type) {
        this.type = type;
    } // setType()

    public void setBaseDamage(int baseDamage) {
        this.baseDamage = baseDamage;
    } // setBaseDamage()

    public void setDexterityCost(int dexterityCost) {
        this.dexterityCost = dexterityCost;
    } // setDexterityCost()
    
} // class