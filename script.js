const perguntas = [

    {
        pergunta: "1. Qual é a principal fonte de energia dos carros elétricos?",
        alternativas: [
            "Gasolina",
            "Energia elétrica armazenada em baterias",
            "Óleo diesel",
            "Etanol"
        ],
        correta: 1
    },

    {
        pergunta: "2. Qual tecnologia é muito utilizada nas baterias dos carros elétricos?",
        alternativas: [
            "Bateria de chumbo comum",
            "Bateria de níquel-cádmio",
            "Bateria de íons de lítio",
            "Bateria de zinco-carbono"
        ],
        correta: 2
    },

    {
        pergunta: "3. O que acontece durante a descarga da bateria?",
        alternativas: [
            "A energia química é convertida em energia elétrica",
            "A bateria deixa de produzir qualquer energia",
            "O combustível é queimado",
            "A bateria produz gasolina"
        ],
        correta: 0
    },

    {
        pergunta: "4. Qual é a função do eletrólito na bateria?",
        alternativas: [
            "Resfriar os pneus",
            "Produzir combustível",
            "Permitir o transporte de íons",
            "Movimentar as rodas"
        ],
        correta: 2
    },

    {
        pergunta: "5. Qual é uma vantagem dos carros elétricos?",
        alternativas: [
            "Emitem mais fumaça",
            "Não emitem gases pelo escapamento durante a condução",
            "Não precisam de energia",
            "Funcionam somente com gasolina"
        ],
        correta: 1
    },

    {
        pergunta: "6. Qual é um desafio ambiental relacionado às baterias?",
        alternativas: [
            "Aumentar o barulho dos motores",
            "Produzir mais fumaça",
            "O descarte inadequado dos materiais",
            "Diminuir a velocidade dos carros"
        ],
        correta: 2
    },

    {
        pergunta: "7. Qual alternativa pode tornar os carros elétricos mais sustentáveis?",
        alternativas: [
            "Ampliar o uso de energia renovável",
            "Aumentar a queima de combustíveis",
            "Descartar baterias no lixo comum",
            "Reduzir a reciclagem"
        ],
        correta: 0
    }

];

let indice = 0;
let pontos = 0;
let respondeu = false;

function carregarPergunta() {

    respondeu = false;

    const perguntaAtual = perguntas[indice];

    document.getElementById("pergunta").textContent =
        perguntaAtual.pergunta;

    document.getElementById("resultado").textContent = "";

    document.getElementById("proxima").style.display = "none";

    const alternativas =
        document.getElementById("alternativas");

    alternativas.innerHTML = "";

    perguntaAtual.alternativas.forEach((alternativa, index) => {

        const botao = document.createElement("button");

        botao.textContent = alternativa;

        botao.className = "opcao";

        botao.onclick = () => verificarResposta(index, botao);

        alternativas.appendChild(botao);

    });

    document.getElementById("pontuacao").textContent =
        `Pergunta ${indice + 1} de ${perguntas.length}`;

}

function verificarResposta(escolha, botao) {

    if (respondeu) return;

    respondeu = true;

    const correta = perguntas[indice].correta;

    const botoes = document.querySelectorAll(".opcao");

    botoes.forEach((b, index) => {

        b.disabled = true;

        if (index === correta) {
            b.classList.add("correta");
        }

    });

    if (escolha === correta) {

        pontos++;

        document.getElementById("resultado").textContent =
            "✓ Muito bem! Resposta correta!";

    } else {

        botao.classList.add("errada");

        document.getElementById("resultado").textContent =
            "✗ Não foi dessa vez! Observe a alternativa correta destacada.";

    }

    document.getElementById("proxima").style.display = "inline-block";

    if (indice === perguntas.length - 1) {

        document.getElementById("proxima").textContent =
            "VER RESULTADO";

    }

}

function proximaPergunta() {

    if (!respondeu) return;

    indice++;

    if (indice < perguntas.length) {

        carregarPergunta();

    } else {

        mostrarResultado();

    }

}

function mostrarResultado() {

    document.getElementById("pergunta").textContent =
        "🏆 Investigação concluída!";

    document.getElementById("alternativas").innerHTML = "";

    document.getElementById("resultado").textContent =
        `Você acertou ${pontos} de ${perguntas.length} perguntas!`;

    document.getElementById("pontuacao").textContent =
        pontos === perguntas.length
        ? "Excelente! Você domina o assunto!"
        : "Continue investigando e aprendendo sobre energia!";

    document.getElementById("proxima").textContent =
        "REFAZER QUIZ";

    document.getElementById("proxima").onclick = reiniciarQuiz;

}

function reiniciarQuiz() {

    indice = 0;
    pontos = 0;
    respondeu = false;

    document.getElementById("proxima").onclick =
        proximaPergunta;

    carregarPergunta();

}

carregarPergunta();