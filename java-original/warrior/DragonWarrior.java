
package warrior;
import java.util.Random;

// abstract is another access modifier
// it makes the Warrior class non-concrete!
public abstract class DragonWarrior {
    // protected is private externally and public internally
    protected String type;
    protected int health; // your hit points
    protected int strength; // used as a damage bonus
    protected int dexterity; // used to help the hit chance

    protected Random randNum = new Random();

    public DragonWarrior() {} // constructor
    
    //===============>>
    //== getters ==>>
    public int getHealth() {
        return this.health < 0 ? 0 : this.health;
        /*
        if(this.health < 0) {
            return 0;
        }
        else {
            return this.health;
        }
        */
    } // getHealth()
    
    public String getType() {
        return this.type;
    } // getType()

    public int getStrength() {
        return this.strength;
    } // getStrength()

    public int getDexterity() {
        return this.dexterity;
    } // getDexterity()

    //===============>>
    //== setters ==>>
    public void setHealth(int health) {
        this.health = health;
    } // setHealth()

    public void setStrength(int strength) {
        this.strength = strength;
    } // setStrength()

    public void setDexterity(int dexterity) {
        this.dexterity = dexterity;
    } // setDexterity()

    public void setType(String type) {
        this.type = type;
    } // setType()

    public void takeHealth(int damageAmount) {
        this.health -= damageAmount;
    } // takeHealth()

} // class