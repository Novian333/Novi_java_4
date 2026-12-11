
package utility;
import warrior.*;
import weapon.*;
import armour.*;

public class Printer {
    public final String RESET = "\u001B[0m";
    public final String RED = "\u001B[31m";
    public final String GREEN = "\u001B[32m";
    public final String YELLOW = "\u001B[33m";
    // System.out.println(RED + "Error: Invalid input!" + RESET);

    public void welcome() {
        // First dragon artwork
        System.out.println(RED + """
             ___          
            /   \\\\        
       /\\\\ | . . \\\\       
     ////\\\\|     ||       
   ////   \\\\ ___//\\       
  ///      \\\\      \\      
 ///       |\\\\      |     
//         | \\\\  \\   \\    
/          |  \\\\  \\   \\   
           |   \\\\ /   /   
           |    \\/   /    
           |     \\\\/|     
           |      \\\\|""" + RESET);     
System.out.printf(GREEN + "%25s%n", "Welcome to Doom 1.0"  + RESET);
System.out.println(RED + """
                   |       \\\\     
                   |        |     
                   |_________\\    
        """ + RESET);    
         
        // Second dragon artwork
        System.out.println(RED + """

              ,{
      '_}
   ;._'.             .-'
   (             \\\\-./ ;.-;
    ; _      |'--,| `  '< ___,
      __)     \\\\`-.__.   /`.-'/
    {;         `/o(o \\\\ | / ,'
      ;  _  __.-'-'`-'  \\\\'
      ' (-,`  .-.     _ -.          _.-.
         /     _))  _/    |        </   `.
        |         /-.   -'        <|      \\\\
         \\\\ _.'"-'`   |  /-.       _;   \\\\   \\\\
          '         /-. |/_       \\\\|   |`.  ;
                  /   \\\\ \\\\ /       \\\\;   ;  `. \\\\
                .;     | `.-'     <|   ;    `-.
               / |._   /   \\\\|--.  _|    ;
             /`_/  -7  |    `\\\\/--.\\\\;    ;
            |   _,/'`  _\\\\   | `./.-|     |
            \\\\_./     /`  __/ _ _\\\\|/      ;
            / |     //||/ ,'`   `:-.     ;
           ; ;      `' "'/        `.`.    |
           | |          |           \\\\     |
           \\\\  \\\\         ;            ;   ;
            `. `.        \\\\      .    |  /
       __.--'"`.-'"--.____`. _   \\\\    .'
______(_(_____/   _         `"`   `.-'
              '-/`  .-'     _____.._)mx ____
                `--'\\\\__,,-'
        """ + RESET);

} // welcome

    public void thankYou(String winner) {
        System.out.printf("%s wins! Thanks for playing!%n", winner);
    } // thankYou

    public void playAgain() {
        System.out.println("Would you like to play again?");
        System.out.println("1) Yes");
        System.out.println("2) No");
    } // playAgain()

    public void warriorMenu() {
        System.out.println(GREEN + "//====================//" + RESET);
        System.out.println(YELLOW + "   Pick your warrior:");
        System.out.println("   1) Dragon Knight");
        System.out.println("   2) Dragon Orc");
        System.out.println("   3) Ice Dragon" + RESET);
        System.out.println(GREEN + "//====================//\n" + RESET);
    } // warriorMenu()

    public void weaponMenu() {
        System.out.println("Pick your weapon:");
        System.out.println("1) DragonSword");
        System.out.println("2) DragonSpear");
        System.out.println("3) DragonAxe");
    } // weaponMenu()

    public void armourMenu() {
        System.out.println("Pick your armour:");
        System.out.println("1) DragonLeather");
        System.out.println("2) DragonChainmail");
        System.out.println("3) DragonPlatemail");
    } // armourMenu()

    public void attackMenu() {
        System.out.println("Choose your attack:");
        System.out.println("1) Basic");
        System.out.println("2) Heavy");
        System.out.println("3) Special");
    } // attackMenu()

    public void stats(DragonWarrior player, DragonWeapon pWeapon, DragonArmour pArmour, 
            DragonWarrior enemy, DragonWeapon eWeapon, DragonArmour eArmour) {
        // player stats
        System.out.printf("Player(%s) stats:%n", player.getType());
        System.out.printf("Health:    %13d%n", player.getHealth());
        System.out.printf("Strength:  %13d%n", player.getStrength());
        System.out.printf("Dexterity: %13d%n%n", player.getDexterity());
        System.out.printf("Your(%s) stats:%n", pWeapon.getType());
        System.out.printf("Base damage:    %8d%n", pWeapon.getBaseDamage());
        System.out.printf("Dexterity cost: %8d%n", pWeapon.getDexterityCost());
        System.out.printf("%s Protection: %8d%n%n", pArmour.getType(), pArmour.getProtectionAmount());

        // enemy stats
        System.out.printf("Enemy(%s) stats:%n", enemy.getType());
        System.out.printf("Health:    %13d%n", enemy.getHealth());
        System.out.printf("Strength:  %13d%n", enemy.getStrength());
        System.out.printf("Dexterity: %13d%n%n", enemy.getDexterity());
        System.out.printf("Your(%s) stats:%n", eWeapon.getType());
        System.out.printf("Base damage:    %8d%n", eWeapon.getBaseDamage());
        System.out.printf("Dexterity cost: %8d%n", eWeapon.getDexterityCost());
        System.out.printf("%s Protection: %8d%n%n", eArmour.getType(), eArmour.getProtectionAmount());
    } // stats()

    public void turnStats(DragonWarrior player, DragonArmour pArmour, 
            DragonWarrior enemy, DragonArmour eArmour) {

        // System.out.println(RED + "Error: Invalid input!" + RESET);

        // player stats
        System.out.println(GREEN + "Player:");
        System.out.printf("Health:        %13d%n", player.getHealth());
        System.out.printf("Armour Amount: %13d%n%n", pArmour.getProtectionAmount());

        // enemy stats
        System.out.println("Enemy:");
        System.out.printf("Health:        %13d%n", enemy.getHealth());
        System.out.printf("Armour Amount: %13d%n%n" + RESET, eArmour.getProtectionAmount());
    } // stats()

    public void hitAmount(String who, int amount) {
        System.out.printf(RED + "%s hits for: %d%n" + RESET, who, amount);
    } // hitAmount()

} // class