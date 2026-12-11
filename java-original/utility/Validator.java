
package utility;

import java.util.Scanner;
import java.util.InputMismatchException;

public class Validator {
    private Scanner input = new Scanner(System.in);

    public Validator() {}

    public int val(int min, int max) {
        int choice = 0;

        try { // runs code that can crash an app
             choice = input.nextInt();
             if(choice >= min && choice <= max) {
                return choice; // returns 1, 2 or 3
             }
             else {
                System.out.printf("Must be between %d and %d%n", min, max);
                choice = 0;
             }
        }
        catch(InputMismatchException e) { // catches errors
            System.out.println("\nNUMBERS ONLY no strings allowed!\n");
                choice = 0;
        }
        catch(Exception e) {
            System.out.println("Something is wrong with the Force");
        }
        finally { // always runs if there is no return
            input.nextLine(); // clears the scanner object
        }

        return choice;
    } // val()

} // class