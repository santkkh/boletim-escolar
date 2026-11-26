import java.util.Scanner;

public class Boletim {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int qtdAlunos;
        String nome;
        double n1, n2, media;

        // contadores
        int aprovados = 0, exame = 0, reprovados = 0;

        // acumulador
        double somaMedias = 0;

        // maior e menor média
        double maiorMedia = 0, menorMedia = 0;
        String melhorAluno = "";

        System.out.println("=== BOLETIM ESCOLAR ===");

        do {
            System.out.print("Quantos alunos na turma? ");
            qtdAlunos = sc.nextInt();
            if (qtdAlunos <= 0) {
                System.out.println("A turma precisa ter pelo menos 1 aluno.");
            }
        } while (qtdAlunos <= 0);

        for (int i = 1; i <= qtdAlunos; i++) {
            sc.nextLine(); // limpa o Enter que sobrou do número anterior

            System.out.print("\nNome do aluno " + i + ": ");
            nome = sc.nextLine();

            do {
                System.out.print("Nota 1 (0 a 10): ");
                n1 = sc.nextDouble();
                if (n1 < 0 || n1 > 10) {
                    System.out.println("Nota inválida.");
                }
            } while (n1 < 0 || n1 > 10);

            do {
                System.out.print("Nota 2 (0 a 10): ");
                n2 = sc.nextDouble();
                if (n2 < 0 || n2 > 10) {
                    System.out.println("Nota inválida.");
                }
            } while (n2 < 0 || n2 > 10);

            media = (n1 + n2) / 2;
            somaMedias += media;

            // %.2f mostra o número com 2 casas decimais
            System.out.printf("Média: %.2f%n", media);

            if (media >= 7) {
                System.out.println("Situação: Aprovado");
                aprovados++;
            } else if (media >= 4) {
                System.out.println("Situação: Exame final");
                exame++;
            } else {
                System.out.println("Situação: Reprovado");
                reprovados++;
            }

            // o primeiro aluno começa sendo o maior e o menor
            if (i == 1 || media > maiorMedia) {
                maiorMedia = media;
                melhorAluno = nome;
            }
            if (i == 1 || media < menorMedia) {
                menorMedia = media;
            }
        }

        System.out.println("\n=== RESUMO DA TURMA ===");
        System.out.println("Aprovados: " + aprovados);
        System.out.println("Em exame: " + exame);
        System.out.println("Reprovados: " + reprovados);
        System.out.printf("Média da turma: %.2f%n", somaMedias / qtdAlunos);
        System.out.printf("Maior média: %.2f (%s)%n", maiorMedia, melhorAluno);
        System.out.printf("Menor média: %.2f%n", menorMedia);

        sc.close();
    }
}
