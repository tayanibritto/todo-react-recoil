Título: To-Do List - Lista de Tarefas (utilizando Recoil)

Descrição: Aplicação em React funcional para gerenciamento de tarefas (To-do List), utilizando o Recoil como ferramenta de gerenciamento de estado global. O projeto permite adicionar, listar, filtrar e remover tarefas, aplicando os conceitos de átomos, seletores e o provedor RecoilRoot. A folha de estilos utilizadas foi a @Emotion/Styled.

Tecnologias utilizadas: React.js · Recoil · Node.js · Emotion/Styled

Instalação:

Passos para clonar e rodar: git clone https://github.com/tayanibritto/todo-react-recoil.git · cd todo-react-recoil · npm install · npm run dev · copiar e colar a URL que o terminal mostrar (geralmente http://localhost:5173) · É necessário ter o Node.js instalado.

Como usar: Você pode adicionar as tarefas digitando-a no input indicado e clicar no botão "+" ou apertando a tecla Enter. Você poderá marcar essa tarefa como "Concluída" ou remover a tarefa, clicando nos campos indicados. Você também pode filtrar as tarefas: concluídas, pendentes ou todas as tarefas.

Estrutura do Projeto: 

src/
    atoms/
        TodoAtoms.jsx
    components/
        Estatisticas.jsx
        Estatisticas.styles.jsx
        TodoFilters.jsx
        TodoFilters.styles.jsx
        TodoForm.jsx
        TodoForm.styles.jsx
        TodoItem.jsx
        TodoItem.styles.jsx
        TodoList.jsx
        TodoList.styles.jsx
    selectors/
        TodoSelectors.jsx
        TodoStats.jsx
    utils/
        LocalStorage.jsx
    App.jsx
    App.styles.jsx
    main.jsx
.gitignore
index.html
package.json
package-lock.json

Observações: É necessário ter o Node.js instalado para o projeto funcionar.