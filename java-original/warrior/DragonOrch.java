
package warrior;

public class DragonOrch extends DragonWarrior {
    private int minHealth = 80;
    private int bonusHealth = 200;
    private int minStrength = 75;
    private int bonusStrength = 150;
    private int minDexterity = 50;
    private int bonusDexterity = 100;

    public DragonOrch() {
        super(); // required and must be first
        setHealth(minHealth + randNum.nextInt(bonusHealth)); // 80 - 279
        setStrength(minStrength + randNum.nextInt(bonusStrength));
        setDexterity(minDexterity + randNum.nextInt(bonusDexterity));
        setType("Orc");
    } // constructor
    
} // class