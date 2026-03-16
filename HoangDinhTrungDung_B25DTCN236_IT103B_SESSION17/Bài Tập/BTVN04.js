let initialTodos = [
 { id:1, task:"Mua bánh chưng", done:true },
 { id:2, task:"Dọn nhà đón Tết", done:true },
 { id:3, task:"Gói bánh chưng", done:false },
 { id:4, task:"Trang trí nhà cửa bằng hoa mai, hoa đào", done:false },
 { id:5, task:"Mua phong bao lì xì", done:false },
 { id:6, task:"Chuẩn bị mâm ngũ quả", done:false }
];

let todos = JSON.parse(localStorage.getItem("myTodos")) || initialTodos;

function renderTodos(){
    let taskList = document.getElementById("taskList");

    let html = "";

    todos.forEach(todo => {

        html += `
        <li class="todo-item ${todo.done ? "done" : "pending"}">

            <span class="icon" onclick="toggleTodo(${todo.id})">
                ${todo.done ? "✔" : "○"}
            </span>

            <span class="task" onclick="toggleTodo(${todo.id})">
                ${todo.task}
            </span>

            <span class="delete-btn" onclick="deleteTodo(${todo.id})">
                🗑️
            </span>

        </li>
        `;
    });

    taskList.innerHTML = html;
}


function addTodo(){
    let input = document.getElementById("taskInput");

    let value = input.value.trim();

    if(value === ""){
        alert("Vui lòng nhập công việc");
        return;
    }

    let newTodo = {
        id: Date.now(),
        task:value,
        done:false
    };

    todos.push(newTodo);

    localStorage.setItem("myTodos", JSON.stringify(todos));

    renderTodos();

    input.value = "";
}


function toggleTodo(id){
    todos.forEach(todo => {
        if(todo.id === id){
            todo.done = !todo.done;
        }
    });

    localStorage.setItem("myTodos", JSON.stringify(todos));

    renderTodos();
}


function deleteTodo(id){
    let confirmDelete = window.confirm("Bạn có chắc muốn xóa công việc này không?");

    if(!confirmDelete){
        return;
    }

    todos = todos.filter(todo => todo.id !== id);

    localStorage.setItem("myTodos", JSON.stringify(todos));

    renderTodos();
}


document.addEventListener("DOMContentLoaded",function(){
    let input = document.getElementById("taskInput");

    input.addEventListener("keypress",function(e){

        if(e.key === "Enter"){
            addTodo();
        }
    });
});

renderTodos();