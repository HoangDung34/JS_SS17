const todos = [
  { id: 1, task: "Mua bánh chưng", done: false },
  { id: 2, task: "Dọn nhà đón Tết", done: false },
  { id: 3, task: "Gói bánh chưng", done: false },
  { id: 4, task: "Trang trí nhà cửa", done: false },
];

let todoList = document.getElementById("todoList");

function renderTodos() {
  todoList.innerHTML = "";

  todos.forEach(list => {
    let results = document.createElement("results");
    results.className = "todo-item";

    results.innerHTML = `
            <span class="icon">🌸</span>
            <span class="task">${list.task}</span>
            <span class="status">${list.done ? "Đã làm" : "Chưa làm"}</span>
        `;

    todoList.appendChild(results);
  });
}

renderTodos();

function saveToLocal() {
  if (!localStorage.getItem("myTodos")) {
    localStorage.setItem("myTodos", JSON.stringify(todos));
  }

}

saveToLocal();