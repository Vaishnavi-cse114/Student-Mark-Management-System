import java.util.Scanner;

public class StudentMarkSystem {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter student name: ");
        String name = sc.nextLine();

        int[] marks = new int[5];
        int total = 0;
        boolean pass = true;

        for (int i = 0; i < 5; i++) {
            System.out.print("Enter subject "
                             + (i + 1) + " mark: ");

            marks[i] = sc.nextInt();
            total += marks[i];

            if (marks[i] < 35) {
                pass = false;
            }
        }

        double average = total / 5.0;

        String grade;

        if (!pass) {
            grade = "Fail";
        } else if (average >= 90) {
            grade = "A+";
        } else if (average >= 80) {
            grade = "A";
        } else if (average >= 70) {
            grade = "B";
        } else if (average >= 60) {
            grade = "C";
        } else {
            grade = "D";
        }

        System.out.println("\n--- STUDENT REPORT ---");
        System.out.println("Name: " + name);
        System.out.println("Total: " + total + "/500");
        System.out.println("Average: " + average);
        System.out.println("Grade: " + grade);
        System.out.println("Result: "
                           + (pass ? "PASS" : "FAIL"));

        sc.close();
    }
}
