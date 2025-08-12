
//   ----- GUESSER GAME -----

// Description:
// This is a simple number-guessing round implemented using java.
// One player is a Guesser who guesses a number and multiple players who have to guess the same number.
// Flow:
// Guesser gives the secret number
// Players then tries to guess the same number
// The umpire collects number from both sections and compares it.
// If the guesser's number matches players' number,the specific player wins.
// Otherwise, all the players loses and the round ends
//There are five rounds in the game to make it more interesting
//Players scores Are also shown after each round
//At the end, the winner is crwowned with the trophy
// -----------*------------




// Importing Scanner class for user input
import java.util.Scanner;

// Main class which starts the round
public class GuesserGame {

// Main method which starts the round
    public static void main(String[] args) {
        System.out.println("-------Game Begins------");
// Creating umpire object to manage the round
        Umpire umpire = new Umpire();
        for (int round = 1; round <= 5; round++) {
//         Umpire collects number from guesser
            umpire.CollectFromGuesser();
//         Umpire collects number from player
            umpire.CollectFromPlayer();
//         Umpire compares the numbers and displays the result
            umpire.compare();
            System.out.println();
            System.out.println("-------   Round:" + round + "  finished    ------");
            System.out.println();
            System.out.println();
            System.out.println("Now,lets move to next round:-");
            System.out.println();
            System.out.println();
        }
        int maxScore=Math.max(umpire.score1,Math.max(umpire.score2,umpire.score3));
        if(umpire.score1 == maxScore && umpire.score1!=0)
            System.out.println("\uD83C\uDFC6 Player1 have won the Game \uD83C\uDFC6");
        if(umpire.score2== maxScore && umpire.score2!=0)
            System.out.println("\uD83C\uDFC6 Player3 have won the Game \uD83C\uDFC6");
        if(umpire.score3 == maxScore && umpire.score3!=0)
            System.out.println("\uD83C\uDFC6 Player3 have won the Game \uD83C\uDFC6");
        System.out.println();
        System.out.println();
            System.out.println("-------Game Finished-------");

    }
}
//Class reprensenting guesser who guesses the number
    class Guesser{
        int GuesserNumber;
//        Mwthod to take input from the guesser
        public int GuesserNumber(){
            Scanner sc = new Scanner(System.in);
            System.out.println("Guesser, please give a number:");
            GuesserNumber= sc.nextInt();
            return GuesserNumber;
    }
}
//Class reprensenting players who try to guess the number
class Player{
    int PlayerNumber;
    public int PlayerNumber(){
        Scanner sc = new Scanner(System.in);
        PlayerNumber = sc.nextInt();
        return PlayerNumber;
    }
}
//Class responsible for managing the round logic
class Umpire{
    int GuesserNum;
    int PlayerNumber1;
    int PlayerNumber2;
    int PlayerNumber3;

    int score1=0;
    int score2=0;
    int score3=0;

    //    Method to collect number from guesser
    public void CollectFromGuesser(){
        Guesser gu = new Guesser();
        GuesserNum = gu.GuesserNumber();
    }
//    Method to collect number from players
    public void CollectFromPlayer(){
        System.out.println("Player1,Guess the Number:");
        Player p1 = new Player();
        PlayerNumber1 = p1.PlayerNumber();
        System.out.println("Player2,Guess the Number:");
        Player p2 = new Player();
        PlayerNumber2 = p2.PlayerNumber();
        System.out.println("Player3,Guess the Number:");
        Player p3 = new Player();
        PlayerNumber3 = p3.PlayerNumber();
    }
//   Method to compare the given numbers and showing the result
    public void compare(){
        if(GuesserNum == PlayerNumber1){
            if(GuesserNum == PlayerNumber2 && GuesserNum == PlayerNumber3){
                System.out.println("Congratulations,all the players have won the round");
                score1++;score2++;score3++;
            }
            else if(GuesserNum == PlayerNumber2){
                System.out.println("Congratulations player1 and player2, you have won the round");
                score1++;score2++;
            }
            else if(GuesserNum == PlayerNumber3){
                System.out.println("Congratulations player1 and player3, you have won the round");
                score1++;score3++;
            }
            else{
                System.out.println("Congratulations player1, you have won the round");
                score1++;
            }
        }
        else if(GuesserNum == PlayerNumber2){
            if(GuesserNum == PlayerNumber3){
                System.out.println("Congratulations player2 and player3, you have won the round");
                score2++;score3++;
            }
        }
        else if(GuesserNum == PlayerNumber3){
            System.out.println("Congratulations player3,you have won the round ");
            score3++;
        }
        else{
            System.out.println("Bad Luck,Nobody wins the round");
        }
        System.out.println("----- Current LeaderBoard -----");
        System.out.println("Player1 score : "+score1);
        System.out.println("Player2 score : "+score2);
        System.out.println("Player3 score : "+score3);
    }
}