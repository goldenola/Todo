//selectors
const todoInput = document.querySelector('.todo-input');
const todoButtton = document.querySelector('.todo-button');
const todoList = document.querySelector('.todo-list');
const filterOption = document.querySelector('.filter-todo');

// Event Listeners
todoButtton.addEventListener('click', addTodo);
todoList.addEventListener('click', deleteCheck);
filterOption.addEventListener('click', filterTodo);

//Functions

function addTodo(event) {
    //prevent form from submitting
    event.preventDefault();
    //Todo DIV
    const todoDiv = document.createElement("div");
    todoDiv.classList.add("todo");
    //create LI
    const newTodo = document.createElement("li");
    newTodo.innerText = todoInput.value;
    newTodo.classList.add('todo-item');
    todoDiv.appendChild(newTodo);
    //check mark button
    const completedButton = document.createElement('button');
    // completedButton.innerHTML = '<i class="fas fa-check"></i>';
    // completedButton.classList.add("complete-btn");
    completedButton.innerHTML = '<div class="fas fa-check">✔</div>';
    completedButton.classList.add("complete-btn");
    todoDiv.appendChild(completedButton);
    //Chek trash Button
    const trashButton = document.createElement('button');
    // trashButton.innerHTML = '<i class="fas fa-trash"></i>';
    // trashButton.classList.add("trash-btn");
    trashButton.innerHTML = '<div class="fas fa-trash">🚮</div>';
    trashButton.classList.add("trash-btn");
    todoDiv.appendChild(trashButton);
    //Append To List
    todoList.appendChild(todoDiv);
    //Clear Todo Input Value
    todoInput.value = "";

}

function deleteCheck(e) {
    const item = e.target;
    //Delete Todo
    if (item.classList[0] === 'trash-btn') {
        const todo = item.parentElement;
        todo.classList.add('fall');
        //Animation
        todo.addEventListener('transitionend', function () {
            todo.remove();
        })

    }
    //CHECK MARK
    if (item.classList[0] === "complete-btn") {
        const todo = item.parentElement;
        todo.classList.toggle("completed");
    }
}

function filterTodo(e) {
    const todos = todoList.childNodes;
    todos.forEach(function (todo) {
        switch (e.target.value) {
            case "all":
                todo.style.display = 'flex';
                break;
            case "completed":
                if (todo.classList.contains('completed')) {
                    todo.style.display = 'flex';
                } else {
                    todo.style.display = "none";
                }
        }
    });
}