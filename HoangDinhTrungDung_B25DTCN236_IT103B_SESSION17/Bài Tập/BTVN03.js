let initialTodos = [
 { id: 1, task: "Mua bánh chưng", done: true },
 { id: 2, task: "Dọn nhà đón Tết", done: true },
 { id: 3, task: "Gói bánh chưng", done: false }
];

let todos = JSON.parse(localStorage.getItem("todos")) || initialTodos;

function renderTodos(){
    let taskList = document.getElementById("taskList");

    let html = "";

    todos.forEach(todo => {

        html += `<li>${todo.task}</li>`;

    });

    taskList.innerHTML = html;

}

function addTodo(){
    let taskInput = document.getElementById("taskInput");

    let value = taskInput.value.trim();

    if(value === ""){
        alert("Vui lòng nhập công việc");
        return;
    }

    let newTodo = {
        id: Date.now(),
        task: value,
        done: false
    };

    todos.push(newTodo);

    localStorage.setItem("todos", JSON.stringify(todos));

    renderTodos();

    taskInput.value = "";

}

document.addEventListener("DOMContentLoaded",function(){

    let taskInput = document.getElementById("taskInput");

    taskInput.addEventListener("keypress",function(e){

        if(e.key === "Enter"){
            addTodo();
        }

    });

});


renderTodos();