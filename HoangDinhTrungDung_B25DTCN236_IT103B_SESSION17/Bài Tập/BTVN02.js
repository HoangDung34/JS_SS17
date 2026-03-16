const initialTodos = [
    { id: 1, task: "Mua bánh chưng", done: false },
    { id: 2, task: "Dọn nhà đón Tết", done: false },
    { id: 3, task: "Gói bánh chưng", done: false },
    { id: 4, task: "Trang trí nhà cửa bằng hoa mai, hoa đào", done: false },
    { id: 5, task: "Mua phong bao lì xì", done: false },
    { id: 6, task: "Chuẩn bị mâm ngũ quả", done: false },
];

let todos = [];

let data = localStorage.getItem("myTodos");

if (data) {
    todos = JSON.parse(data);
} else {
    todos = initialTodos;
    localStorage.setItem("myTodos", JSON.stringify(todos));
}

const todoList = document.getElementById("todoList");

function renderTodos() {
    todoList.innerHTML = "";

    todos.forEach(function (todo) {

        const li = document.createElement("li");
        li.classList.add("todo-item");

        if (todo.done) {
            li.classList.add("done");
        }

        li.innerHTML = `
            <span>${todo.done ? "✔" : "○"}</span>
            <span>${todo.task}</span>
        `;

        li.onclick = function () {
            todo.done = !todo.done;
            localStorage.setItem("myTodos", JSON.stringify(todos));
            renderTodos();
        };

        todoList.appendChild(li);
    });

}

renderTodos();

