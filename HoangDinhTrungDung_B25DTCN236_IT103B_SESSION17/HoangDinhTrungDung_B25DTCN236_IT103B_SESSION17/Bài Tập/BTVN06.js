let todos = JSON.parse(localStorage.getItem("myTodos")) || [];

function renderTodos() {
  const list = document.getElementById("todoList");
  list.innerHTML = "";

  if (todos.length === 0) {
    list.innerHTML = "<p>Chưa có công việc nào...</p>";
  }

  todos.forEach(todo => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = todo.task;
    span.className = todo.done ? "done" : "";
    span.onclick = () => toggleTodo(todo.id);

    const actions = document.createElement("div");
    actions.className = "actions";

    const editBtn = document.createElement("button");
    editBtn.textContent = "✏️";
    editBtn.onclick = () => editTodo(todo.id, span, li);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑️";
    deleteBtn.onclick = () => deleteTodo(todo.id);

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(actions);

    list.appendChild(li);
  });

  updateStats();
}

function updateStats() {
  const total = todos.length;
  const done = todos.filter(t => t.done).length;
  const percent = total === 0 ? 0 : ((done / total) * 100).toFixed(1);

  document.getElementById("stats").textContent =
    `Tổng công việc: ${total} | Đã hoàn thành: ${done} (${percent}%)`;
}

function addTodo() {
  const input = document.getElementById("todoInput");
  const value = input.value.trim();

  if (value === "") return alert("Không được để trống!");

  todos.push({
    id: Date.now(),
    task: value,
    done: false
  });

  save();
  input.value = "";
}

function toggleTodo(id) {
  todos = todos.map(t =>
    t.id === id ? { ...t, done: !t.done } : t
  );
  save();
}

function deleteTodo(id) {
  if (!confirm("Bạn có chắc muốn xóa?")) return;

  todos = todos.filter(t => t.id !== id);
  save();
}

function clearAll() {
  if (!confirm("Bạn có chắc muốn xóa TOÀN BỘ công việc không?")) return;

  todos = [];
  localStorage.removeItem("myTodos");
  renderTodos();
}

function editTodo(id, span, li) {
  const oldValue = span.textContent;

  const input = document.createElement("input");
  input.type = "text";
  input.value = oldValue;

  li.replaceChild(input, span);

  input.focus();
  input.select();

  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      const newValue = input.value.trim();
      if (newValue === "") return;

      todos = todos.map(t =>
        t.id === id ? { ...t, task: newValue } : t
      );

      save();
    }

    if (e.key === "Escape") {
      renderTodos();
    }
  });

  input.addEventListener("blur", function () {
    renderTodos();
  });
}

function save() {
  localStorage.setItem("myTodos", JSON.stringify(todos));
  renderTodos();
}

document.getElementById("todoInput").addEventListener("keydown", function(e) {
  if (e.key === "Enter") addTodo();
});

renderTodos();