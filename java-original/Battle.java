
import utility.*;
import warrior.*;
import weapon.*;
import armour.*;
import java.util.Scanner;
import java.util.Random;

public class Battle {
    // general objects
    private static Scanner sInput = new Scanner(System.in);
    private static Scanner nInput = new Scanner(System.in);
    private static Random randNum = new Random();

    // player/enemy objects
    private static DragonWarrior player; // non-instantiated!
    private static DragonWeapon pWeapon; 
    private static DragonArmour pArmour;
    private static DragonWarrior enemy;
    private static DragonWeapon eWeapon;
    private static DragonArmour eArmour;

    // general objects
    private static Printer ink = new Printer();
    private static Validator vlad = new Validator();

    // vars
    private static boolean gameOver = false;
    private static boolean newGame = true;
    private static boolean isPlayerTurn = true;
    private static boolean goodPick = false;
    private static int attackChoice1;
    private static int damage;
    private static String winner = "";
    private static int minChoice = 1;
    private static int maxChoice = 3;
    private static int choice;
    private static int attackChoice;

    public static void main(String[] args) {
        ink.welcome();
     

        //====================>>
        //== Main Game Loop
        while(!gameOver) {
            if(newGame){
                gameSetup(); //moved setup code
                ink.stats(player, pWeapon, pArmour, enemy, eWeapon, eArmour);
                newGame = false; // important
            } // newGame if

            if(isPlayerTurn) { // player turn
                ink.attackMenu();

                while (!goodPick) {
                    choice = vlad.val(minChoice, maxChoice);
                    if(choice != 0) {
                        createAttack(choice);
                        goodPick = true;
                    }
                    else {
                        ink.attackMenu();
                        goodPick = false;
                    }
                } // while
                goodPick = false;

                damage = pWeapon.strike(player, pArmour, attackChoice1);
                damage = eArmour.damageReduction(damage); // takes 5 off damage
                eArmour.setArmourEffectiveness(damage); // calls the polymorphic method in the child
                
                if(damage > 0) {
                    ink.hitAmount("Player", damage);
                    enemy.takeHealth(damage);
                    if(enemy.getHealth() <= 0) {
                        winner = "Player";
                        gameOver = true;
                    }
                }
                else {
                    System.out.println("Missed! No damage!");
                }
                isPlayerTurn = !isPlayerTurn;
            }
            else { // enemy turn
                attackChoice1 = randNum.nextInt(3) + 1;

                damage = eWeapon.strike(enemy, eArmour, attackChoice1);
                damage = pArmour.damageReduction(damage); // takes 5 off damage
                pArmour.setArmourEffectiveness(damage); // reduces the players armour effectiveness
                
                if(damage > 0) {
                    ink.hitAmount("Enemy", damage);
                    player.takeHealth(damage);
                    if(player.getHealth() <= 0) {
                        winner = "Enemy";
                        gameOver = true;
                    }
                }
                else {
                    System.out.println("Enemy Missed!");
                }
                isPlayerTurn = !isPlayerTurn;
            } // gameOver if

            ink.turnStats(player, pArmour, enemy, eArmour);

            if(gameOver) {
                ink.thankYou(winner);
                ink.playAgain();
                choice = nInput.nextInt();
                if(choice == 1) {
                    reset();
                }
                else {
                    System.out.println("Thank you see you soon");
                }
             } // gameOver if
              }  // while()  
    } // main

    // helper methods
    private static void createAttack(int choice) {
        attackChoice1 = choice;
    }

    private static void gameSetup() {
        setupPlayer();

        //===== Enemy Setup =====>>
        isPlayerTurn = false;
        createWarrior(randNum.nextInt(3) + 1);
        createWeapon(randNum.nextInt(3) + 1);
        createArmour(randNum.nextInt(3) + 1);
        isPlayerTurn = true;
    }
    private static void createWarrior(int choice) {
        switch (choice) {
            case 1: // human
                if(isPlayerTurn)
                    player = new DragonKnight(); // object is now ready to use!
                else
                    enemy = new DragonKnight();
                break;
            case 2: // orc
                if(isPlayerTurn)
                    player = new DragonOrch();
                else
                    enemy = new DragonOrch();
                break;
            case 3: // elf
                if(isPlayerTurn) {
                    player = new IceDragon();
                }
                else {
                    enemy = new IceDragon();
                }
                break;
            default:
                // oops
                break;
        } // switch
    } // createWarrior()

    private static void createWeapon(int choice) {
        switch (choice) {
            case 1: // sword
                if(isPlayerTurn)
                    pWeapon = new DragonSword();
                else
                    eWeapon = new DragonSword();
                break;
            case 2: // spear
                if(isPlayerTurn)
                    pWeapon = new DragonSpear();
                else 
                    eWeapon = new DragonSpear();
                break;
            case 3: // axe
                if(isPlayerTurn)
                    pWeapon = new DragonAxe();
                else
                    eWeapon = new DragonAxe();
                break;
            default:
                // oops
                break;
        } // switch
    } // createWeapon()

    private static void createArmour(int choice) {
        switch (choice) {
            case 1: // leather
                if(isPlayerTurn)
                    pArmour = new DragonLeather();
                else
                    eArmour = new DragonLeather();
                break;
            case 2: // chainmail
                if(isPlayerTurn)
                    pArmour = new DragonChainmail();
                else 
                    eArmour = new DragonChainmail();
                break;
            case 3: // platemail
                if(isPlayerTurn)
                    pArmour = new DragonPlatemail();
                else
                    eArmour = new DragonPlatemail();
                break;
            default:
                // oops
                break;
        } // switch
    } // createArmour()

    private static void reset() {
        gameOver = false;
        isPlayerTurn = true;
        goodPick = false;
        newGame = true;

        // null our game objects
        player = null;
        enemy = null;
        pWeapon = null;
        pArmour = null;
        enemy = null;
        eWeapon = null;
        eArmour = null;
    


        setupPlayer();

        //===== Enemy Setup =====>>
        isPlayerTurn = false;
        createWarrior(randNum.nextInt(3) + 1);
        createWeapon(randNum.nextInt(3) + 1);
        createArmour(randNum.nextInt(3) + 1);
        isPlayerTurn = true;

        ink.stats(player, pWeapon, pArmour, enemy, eWeapon, eArmour);
    } // reset

    private static void setupPlayer() {
        //===== Player Setup =====>>

        // warrior
        ink.warriorMenu(); // prints the warrior menu
        while (!goodPick) {
            choice = vlad.val(minChoice, maxChoice);
            if(choice != 0) {
                createWarrior(choice);
                goodPick = true;
            }
            else {
                ink.warriorMenu(); 
                goodPick = false;
            }
        } // while
        goodPick = false;

        // weapon
        ink.weaponMenu(); // prints the weapon menu
        while (!goodPick) {
            choice = vlad.val(minChoice, maxChoice);
            if(choice != 0) {
                createWeapon(choice);
                goodPick = true;
            }
            else {
                ink.weaponMenu(); 
                goodPick = false;
            }
        } // while
        goodPick = false;

        // armour
        ink.armourMenu(); // prints the armour menu
        while (!goodPick) {
            choice = vlad.val(minChoice, maxChoice);
            if(choice != 0) {
                createArmour(choice);
                goodPick = true;
            }
            else {
                ink.armourMenu(); 
                goodPick = false;
            }
        } // while
    } // setupPlayer
} // class
