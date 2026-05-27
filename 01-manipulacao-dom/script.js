// --- 1. SELEÇÃO DE ELEMENTOS (DOM) ---
const todoForm = document.querySelector("#todo-form");     // Selecione o formulário (#todo-form)
const todoInput = document.querySelector("#todo-input");    // Selecione o input de texto (#todo-input)
const todoList = document.querySelector("#todo-list");     // Selecione a lista UL (#todo-list)
const taskCounter = document.querySelector("#task-counter");  // Selecione o contador (#task-counter)

// Array que armazenará nosso estado (nossa lista de tarefas)
let tasks = [];

// --- 2. ATUALIZAR CONTADOR DE TAREFAS ---
function updateCounter() {
    const totalTasks = tasks.length;
    
    // RESOLVIDO: Define o texto dinamicamente com base na quantidade de itens
    if (taskCounter) {
        taskCounter.textContent = totalTasks === 1 ? "1 tarefa" : `${totalTasks} tarefas`;
    }
}

// --- 3. RENDERIZAR TAREFAS NA TELA ---
function renderTasks() {
    // Limpa a lista antes de renderizar para não duplicar
    if (todoList) {
        todoList.innerHTML = '';
    }

    // Percorre o array de tarefas
    tasks.forEach(task => {
        // Criar o elemento principal da li
        const li = document.createElement('li');
        li.className = 'task-item';
        if (task.completed) {
            li.classList.add('completed');
        }

        // Criar o container do conteúdo (texto + checkbox customizado)
        const contentDiv = document.createElement('div');
        contentDiv.className = 'task-content';
        
        // Criar o checkbox visual
        const checkbox = document.createElement('div');
        checkbox.className = 'custom-checkbox';

        // Criar o texto da tarefa
        const textSpan = document.createElement('span');
        textSpan.className = 'task-text';
        textSpan.textContent = task.text;

        // Juntar os elementos de conteúdo
        contentDiv.appendChild(checkbox);
        contentDiv.appendChild(textSpan);

        // RESOLVIDO: Passando o task.id correto para a função toggleTask
        contentDiv.addEventListener("click", function() {
            toggleTask(task.id);
        });
        
        // Criar o botão de deletar (um simples 'X')
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = '✕';
        
        // RESOLVIDO: Passando o task.id correto para a função deleteTask
        deleteBtn.addEventListener("click", function() {
            deleteTask(task.id);
        });

        // Adicionar tudo dentro da li
        li.appendChild(contentDiv);
        li.appendChild(deleteBtn);

        // Adicionar a li na lista (UL)
        if (todoList) {
            todoList.appendChild(li);
        }
    });

    // Atualiza o contador de tarefas
    updateCounter();
}

// --- 4. ADICIONAR UMA NOVA TAREFA ---
function addTask(text) {
    // Cria um objeto de tarefa com id único e estado 'completed' falso
    const newTask = {
        id: Date.now(), // gera um ID único usando o timestamp
        text: text,
        completed: false
    };

    // RESOLVIDO: Adiciona a 'newTask' no array 'tasks'
    tasks.push(newTask);
    
    // Renderiza novamente a tela
    renderTasks();
}

// --- 5. ALTERAR ESTADO DA TAREFA (CONCLUÍDA / PENDENTE) ---
function toggleTask(id) {
    // Recria o array 'tasks' mapeando cada item
    tasks = tasks.map(task => {
        if (task.id === id) {
            // Retorna um novo objeto com a propriedade 'completed' invertida
            return { ...task, completed: !task.completed };
        }
        // Se não for a tarefa que buscamos, retorna ela sem alterações
        return task;
    });

    // Renderiza novamente para aplicar os estilos CSS de concluído
    renderTasks();
}

// --- 6. DELETAR UMA TAREFA ---
function deleteTask(id) {
    // RESOLVIDO: Filtra a lista mantendo apenas quem tem o ID diferente do selecionado
    tasks = tasks.filter(task => task.id !== id);

    // Renderiza novamente
    renderTasks();
}

// --- 7. ESCUTAR O FORMULÁRIO ---
if (todoForm) {
    todoForm.addEventListener('submit', function(event) {
        // Impede o formulário de recarregar a página ao dar submit
        event.preventDefault();

        if (todoInput) {
            const taskText = todoInput.value.trim();
            
            if (taskText !== '') {
                addTask(taskText);
                
                // RESOLVIDO: Limpa o input após o cadastro para nova digitação
                todoInput.value = '';
            }
        }
    });
}