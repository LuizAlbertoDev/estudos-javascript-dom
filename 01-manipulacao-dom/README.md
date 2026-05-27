# 🌳 Manipulação da DOM (Document Object Model)

A DOM é a representação do seu HTML como uma estrutura de árvore de objetos na memória do navegador. O JavaScript usa essa estrutura para ler e alterar dinamicamente o HTML e o CSS da página.

## 🔑 Conceitos Chave

### 1. Selecionar Elementos
Para alterar algo na tela, primeiro você precisa "pegar" o elemento HTML correspondente:
```javascript
// Selecionar por ID
const botao = document.getElementById('meu-botao');

// Selecionar usando seletores CSS (o mais moderno e flexível)
const input = document.querySelector('.input-tarefa'); // Pega o primeiro elemento com essa classe
const todosOsItens = document.querySelectorAll('.item'); // Pega todos e retorna uma NodeList
```

### 2. Escutar Eventos (Event Listeners)
Para reagir a ações do usuário (cliques, digitação, submissão de formulários):
```javascript
botao.addEventListener('click', function(event) {
    console.log('O botão foi clicado!');
});
```

### 3. Modificar Elementos
Você pode alterar o conteúdo de texto, classes CSS e atributos:
```javascript
// Alterar texto
elemento.textContent = "Novo texto";

// Alterar classes (útil para mudar estilos dinamicamente)
elemento.classList.add('ativo');
elemento.classList.remove('inativo');
elemento.classList.toggle('concluido'); // Adiciona se não tiver, remove se tiver

// Criar novos elementos HTML
const novoItem = document.createElement('li');
novoItem.textContent = "Estudar DOM";
lista.appendChild(novoItem); // Adiciona na lista
```

---

## 🎯 Desafio Prático: Gerenciador de Tarefas
Nesta pasta, preparei a estrutura de um gerenciador de tarefas moderno (HTML e CSS já estilizados).

**Seu Objetivo**: Abrir o arquivo [script.js](file:///C:/Users/luiza/.gemini/antigravity/scratch/jornada-fullstack/01-manipulacao-dom/script.js) e completar os códigos marcados com `// TODO:` para fazer a aplicação funcionar!

### Como testar:
1. Abra o arquivo `index.html` no seu navegador (basta clicar duas vezes nele ou usar uma extensão como Live Server no VS Code).
2. Escreva as funções no `script.js` e veja as tarefas surgirem e sumirem na tela!
