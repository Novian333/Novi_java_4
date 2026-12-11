
package armour;

public class DragonLeather extends DragonArmour {
    // attrs
    private int protectionAmount = 50; // 5
    private int dexterityCost = 10;

    // constructor
    public DragonLeather() {
        super();
        super.setProtectionAmount(protectionAmount);
        super.setDexterityCost(dexterityCost);
        super.setType("Leather");
    } // constructor()

    public void setArmourEffectiveness(int damage) {
        this.protectionAmount -= randNum.nextInt(1) + 1 + (damage / 10);
        super.setProtectionAmount(this.protectionAmount);
    } // setArmourEffectiveness()
    
} // class