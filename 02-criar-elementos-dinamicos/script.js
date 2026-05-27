// 1. Selecionar os elementos do HTML
const inputItem = document.querySelector('#item-input');
const botaoAdd = document.querySelector('#add-botao');
const lista = document.querySelector('#lista-materias');

// 2. Escutar o evento de clique no botão
botaoAdd.addEventListener('click', function() {
    // Pegamos o texto que o usuário digitou
    const texto = inputItem.value.trim();

    // Se o input não estiver vazio...
    if (texto !== "") {
        
        // PASSO A: Criar um novo elemento HTML do tipo <li> na memória
        // Dica: use document.createElement('li')
        const novoItem = document.createElement("li"); 

        // PASSO B: Definir o texto desse novo <li> com o texto digitado
        // Dica: use novoItem.textContent = texto
        novoItem.textContent = texto
        

        // PASSO C: Adicionar o novo <li> como "filho" da nossa <ul> (lista)
        // Dica: use lista.appendChild(novoItem)
        lista.appendChild(novoItem)
        

        // PASSO D: Limpar o campo de input para que o usuário possa digitar outra coisa
        // Dica: mude o valor do inputItem para vazio
        inputItem.value = ""
        
    }
});
