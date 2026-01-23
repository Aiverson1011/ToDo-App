const listEl = document.getElementById("todoList");
const formEl = document.getElementById("createForm");
const inputEl = document.getElementById("todoInput");
const refreshBtn = document.getElementById("refreshBtn");
const countEl = document.getElementById("count");

async function api(path, options = {}) {
  const res = await fetch(path, {
    headers: { "Content-Type": "application/json" },
    ...options
  });

  // Try to parse JSON either way
  const data = await res.json().catch(() => null);

  if (!res.ok) {
    const msg = data?.error || `Request failed (${res.status})`;
    throw new Error(msg);
  }
  return data;
}

function render(todos) {
  listEl.innerHTML = "";

  const doneCount = todos.filter(t => t.done).length;
  countEl.textContent = `${todos.length} total • ${doneCount} done`;

  for (const todo of todos) {
    const li = document.createElement("li");
    li.className = `item ${todo.done ? "done" : ""}`;

    const left = document.createElement("div");
    left.className = "left";
    left.title = "Click to toggle done";
    left.addEventListener("click", () => toggleDone(todo));

    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = todo.done ? "Done" : "Todo";

    const text = document.createElement("span");
    text.className = "text";
    text.textContent = todo.text;

    left.appendChild(badge);
    left.appendChild(text);

    const actions = document.createElement("div");
    actions.className = "actions";

    const editBtn = document.createElement("button");
    editBtn.className = "secondary";
    editBtn.type = "button";
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => editTodo(todo));

    const delBtn = document.createElement("button");
    delBtn.className = "danger";
    delBtn.type = "button";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => deleteTodo(todo));

    actions.appendChild(editBtn);
    actions.appendChild(delBtn);

    li.appendChild(left);
    li.appendChild(actions);
    listEl.appendChild(li);
  }
}

async function loadTodos() {
  const todos = await api("/api/todos");
  render(todos);
}

async function createTodo(text) {
  await api("/api/todos", {
    method: "POST",
    body: JSON.stringify({ text })
  });
  await loadTodos();
}

async function toggleDone(todo) {
  await api(`/api/todos/${todo._id}`, {
    method: "PUT",
    body: JSON.stringify({ done: !todo.done })
  });
  await loadTodos();
}

async function editTodo(todo) {
  const next = prompt("Edit to-do text:", todo.text);
  if (next === null) return; // cancelled
  if (!next.trim()) return alert("To-do text cannot be empty.");

  await api(`/api/todos/${todo._id}`, {
    method: "PUT",
    body: JSON.stringify({ text: next })
  });
  await loadTodos();
}

async function deleteTodo(todo) {
  const ok = confirm(`Delete: "${todo.text}"?`);
  if (!ok) return;

  await api(`/api/todos/${todo._id}`, { method: "DELETE" });
  await loadTodos();
}

formEl.addEventListener("submit", async (e) => {
  e.preventDefault();
  const text = inputEl.value.trim();
  if (!text) return;
  inputEl.value = "";

  try {
    await createTodo(text);
  } catch (err) {
    alert(err.message);
  }
});

refreshBtn.addEventListener("click", () => loadTodos());

loadTodos().catch((err) => alert(err.message));
