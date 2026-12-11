
package warrior;

public class IceDragon extends DragonWarrior {
    private int minHealth = 80;
    private int bonusHealth = 100;
    private int minStrength = 75;
    private int bonusStrength = 100;
    private int minDexterity = 200;
    private int bonusDexterity = 100;

    public IceDragon() {
        super(); // required and must be first
        setHealth(minHealth + randNum.nextInt(bonusHealth)); // 80 - 179
        setStrength(minStrength + randNum.nextInt(bonusStrength));
        setDexterity(minDexterity + randNum.nextInt(bonusDexterity));
        setType("Elf");
    } // constructor
    
} // class