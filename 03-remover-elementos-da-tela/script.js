const inputTarefa = document.querySelector('#tarefa-input');
const botaoAdd = document.querySelector('#add-botao');
const lista = document.querySelector('#lista-tarefas');

botaoAdd.addEventListener('click', function() {
    const texto = inputTarefa.value.trim();

    if (texto !== "") {
        const novoItem = document.createElement('li');
        novoItem.textContent = texto;

        // --- NOVO PASSO ---
        // TODO: Adicione um evento de clique no 'novoItem'.
        // Quando esse item for clicado, ele deve se auto-remover da tela usando 'novoItem.remove()'
        // Dica: novoItem.addEventListener('click', function() { ... })
        novoItem.addEventListener("click",()=> {
            novoItem.remove()
        })
        

        lista.appendChild(novoItem);
        inputTarefa.value = "";
    }
});
