
document.addEventListener('DOMContentLoaded', () => {
    const todoInput = document.getElementById('todo-input')
    const addButton = document.getElementById('add-button')
    const todoList = document.getElementById('todo-list')

    addButton.addEventListener('click', addTodo)

    document.addEventListener('keypress', (event) => {
        if(event.key == 'Enter') {
            addTodo();
        }
    })

    function addTodo() {
        //Pega o que ta escrito no input
        const texto = todoInput.value.trim();
        //Verificar se tem algo
        if(texto !== '') {
            //Adicionar na lista

            //criar LI
            const li = document.createElement('li');
            //adicionar na li o texto do input.
            li.textContent = texto;
            //criar um botão pra colocar no LI
            const deleteButton = document.createElement('button');
            //texto do botao
            deleteButton.textContent = "Deletar";
            //atribuir class ao butao
            deleteButton.className = "delete-button";
            //adiciona um evento ao botão para remover a li.
            deleteButton.addEventListener('click', () => {
                //remover o LI do todolist
                todoList.removeChild(li)
            })
            // atribui o botao de delete ao li.
            li.appendChild(deleteButton);

            //atribui ao ul, uma coluna da lista, no caso o li.
            todoList.appendChild(li);
            // zera o valor do input apos enviar;
            todoInput.value = '';
            //foca o input na hora de escrever
            todoInput.focus();
        };
    };
});

