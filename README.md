# 📘 Boletim Escolar

Calcula a média dos alunos, mostra a situação de cada um e gera o resumo da turma.

🔗 **[Abrir o site](https://santkkh.github.io/boletim-escolar/)**

O projeto tem duas versões independentes que seguem a mesma lógica:

- **Web** (HTML, CSS e JavaScript), com visual de caderneta e carimbo de situação.
- **Terminal** (Java).

## Funcionalidades

- Lançamento de nome e duas notas por aluno
- Validação das notas (de 0 a 10)
- Contagem de aprovados, em exame e reprovados
- Média da turma, maior média e menor média
- Remoção de um aluno (versão web)

## Regra de aprovação

| Média | Situação |
|---|---|
| 7,00 ou mais | Aprovado |
| De 4,00 até 6,99 | Exame final |
| Abaixo de 4,00 | Reprovado |

Cada escola tem sua regra: basta mudar os números no `if` de `Boletim.java` e na função `situacao` de `script.js` (e o texto do topo em `index.html`).

## Como rodar

### Versão web

Abra o arquivo `index.html` no navegador. Não precisa instalar nada.

### Versão Java

É preciso ter o JDK instalado.

```bash
cd java
javac -encoding UTF-8 Boletim.java
java Boletim
```

> Em computadores configurados em português, o Java espera **vírgula** nas casas decimais (`7,5`). Em inglês, ponto (`7.5`).

## Estrutura

```
boletim-escolar/
├── index.html
├── style.css
├── script.js
├── java/
│   └── Boletim.java
└── README.md
```

## Conceitos praticados

- **Java:** `Scanner`, laço `for`, `do-while`, `if / else if / else`, contadores, acumulador, maior e menor valor
- **JavaScript:** manipulação do DOM, eventos, listas (arrays), objetos e funções
- **HTML e CSS:** tabelas, animação simples e layout responsivo

## Próximas melhorias

- [ ] Salvar a turma com `localStorage`
- [ ] Permitir editar as notas de um aluno
- [ ] Aceitar mais de duas notas

## Autor

**Gabriel Araújo**, estudante de Sistemas de Informação na Unitins (Palmas/TO).
