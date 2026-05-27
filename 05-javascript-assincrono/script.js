// 1. Selecionamos os elementos da tela
const textoConselho = document.querySelector('#conselho-texto');
const botaoConselho = document.querySelector('#botao-conselho');

// 2. Criamos uma função ASSÍNCRONA usando a palavra chave 'async'
// Isso permite que usemos 'await' dentro dela para esperar a internet responder.
async function buscarConselho() {
    try {
        textoConselho.textContent = "Carregando conselho...";

        // PASSO A: Fazer a requisição para a API usando o fetch()
        // Coloque 'await' antes do fetch para esperar a resposta chegar da internet
        const resposta = await fetch('https://api.adviceslip.com/advice');

        // PASSO B: Converter a resposta bruta em um objeto JavaScript (JSON)
        // Coloque 'await' antes de resposta.json()
        const dados = await resposta.json();

        // PASSO C: Atualizar a tela com o conselho retornado pela API
        // A API nos envia o conselho dentro de: dados.slip.advice
        textoConselho.textContent = `"${dados.slip.advice}"`;

    } catch (erro) {
        // Se a internet falhar ou der erro, o código entra aqui
        textoConselho.textContent = "Ops! Não conseguimos carregar o conselho. Tente novamente.";
        console.error("Erro ao buscar conselho:", erro);
    }
}

// 3. Adicionamos o evento de clique no botão para chamar nossa função
botaoConselho.addEventListener('click', buscarConselho);
