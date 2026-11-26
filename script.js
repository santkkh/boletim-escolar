// lista com todos os alunos lançados
const alunos = [];

const formulario = document.getElementById("formulario");
const campoNome = document.getElementById("nome");
const campoNota1 = document.getElementById("nota1");
const campoNota2 = document.getElementById("nota2");
const erro = document.getElementById("erro");
const lista = document.getElementById("lista");

// transforma o texto digitado em número (aceita vírgula ou ponto)
function lerNumero(texto) {
    if (texto.trim() === "") {
        return NaN;
    }
    const numero = Number(texto.replace(",", "."));
    return Number.isFinite(numero) ? numero : NaN;
}

function formatar(nota) {
    return nota.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function notaValida(nota) {
    return nota >= 0 && nota <= 10;
}

// mesma regra da versão em Java
function situacao(media) {
    if (media >= 7) {
        return { texto: "Aprovado", classe: "aprovado" };
    } else if (media >= 4) {
        return { texto: "Exame final", classe: "exame" };
    }
    return { texto: "Reprovado", classe: "reprovado" };
}

function criarCelula(texto) {
    const celula = document.createElement("td");
    celula.textContent = texto; // textContent não executa HTML digitado no nome
    return celula;
}

// recalcula o resumo e redesenha a tabela
function atualizarTela(destacarUltimo) {
    const contagem = { aprovado: 0, exame: 0, reprovado: 0 };
    let somaMedias = 0;
    let maior = null;
    let menor = null;

    lista.textContent = "";

    for (let i = 0; i < alunos.length; i++) {
        const aluno = alunos[i];
        const media = (aluno.nota1 + aluno.nota2) / 2;
        const resultado = situacao(media);

        contagem[resultado.classe]++;
        somaMedias += media;

        if (maior === null || media > maior.media) {
            maior = { nome: aluno.nome, media: media };
        }
        if (menor === null || media < menor.media) {
            menor = { nome: aluno.nome, media: media };
        }

        const linha = document.createElement("tr");
        linha.appendChild(criarCelula(aluno.nome));
        linha.appendChild(criarCelula(formatar(aluno.nota1)));
        linha.appendChild(criarCelula(formatar(aluno.nota2)));
        linha.appendChild(criarCelula(formatar(media)));

        const carimbo = document.createElement("span");
        carimbo.className = "carimbo " + resultado.classe;
        carimbo.textContent = resultado.texto;
        if (destacarUltimo && i === alunos.length - 1) {
            carimbo.classList.add("novo");
        }
        const celulaSituacao = document.createElement("td");
        celulaSituacao.appendChild(carimbo);
        linha.appendChild(celulaSituacao);

        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = "remover";
        botao.textContent = "Remover";
        botao.addEventListener("click", function () {
            alunos.splice(i, 1);
            atualizarTela(false);
        });
        const celulaBotao = document.createElement("td");
        celulaBotao.appendChild(botao);
        linha.appendChild(celulaBotao);

        lista.appendChild(linha);
    }

    const temAlunos = alunos.length > 0;

    document.getElementById("aprovados").textContent = contagem.aprovado;
    document.getElementById("exame").textContent = contagem.exame;
    document.getElementById("reprovados").textContent = contagem.reprovado;
    document.getElementById("media-turma").textContent =
        temAlunos ? formatar(somaMedias / alunos.length) : "Sem notas";
    document.getElementById("melhor").textContent =
        temAlunos ? formatar(maior.media) + " (" + maior.nome + ")" : "Sem notas";
    document.getElementById("menor").textContent =
        temAlunos ? formatar(menor.media) + " (" + menor.nome + ")" : "Sem notas";
    document.getElementById("vazio").hidden = temAlunos;
}

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault(); // não recarrega a página

    const nome = campoNome.value.trim();
    const nota1 = lerNumero(campoNota1.value);
    const nota2 = lerNumero(campoNota2.value);

    if (nome === "") {
        erro.textContent = "Digite o nome do aluno.";
        campoNome.focus();
        return;
    }
    if (!notaValida(nota1) || !notaValida(nota2)) {
        erro.textContent = "As duas notas precisam ser números de 0 a 10.";
        return;
    }

    erro.textContent = "";
    alunos.push({ nome: nome, nota1: nota1, nota2: nota2 });

    formulario.reset();
    campoNome.focus();
    atualizarTela(true);
});

atualizarTela(false);
