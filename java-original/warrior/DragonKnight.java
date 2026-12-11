
package warrior;

public class DragonKnight extends DragonWarrior {
    private int minHealth = 80;
    private int bonusHealth = 200;
    private int minStrength = 75;
    private int bonusStrength = 100;
    private int minDexterity = 50;
    private int bonusDexterity = 50;

    public DragonKnight() {
        super(); // required and must be first
        setHealth(minHealth + randNum.nextInt(bonusHealth)); // 80 - 279
        setStrength(minStrength + randNum.nextInt(bonusStrength)); // 75 - 224
        setDexterity(minDexterity + randNum.nextInt(bonusDexterity)); // 50 - 99
        setType("Human");
    } // constructor
    
} // class