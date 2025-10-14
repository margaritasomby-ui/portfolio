const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const clearBtn = document.getElementById("clear");

let todos = JSON.parse(localStorage.getItem("todos") || "[]");

function save() {
  localStorage.setItem("todos", JSON.stringify(todos));
}
function render() {
  list.innerHTML = "";
  todos.forEach((t, i) => {
    const li = document.createElement("li");
    if (t.done) li.classList.add("done");

    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = t.done;
    cb.addEventListener("change", () => {
      todos[i].done = !todos[i].done;
      save();
      render();
    });

    const span = document.createElement("span");
    span.textContent = t.text;

    const del = document.createElement("button");
    del.textContent = "Slett";
    del.addEventListener("click", () => {
      todos.splice(i, 1);
      save();
      render();
    });

    li.append(cb, span, del);
    list.append(li);
  });
}
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  todos.push({ text, done: false });
  input.value = "";
  save();
  render();
});
clearBtn.addEventListener("click", () => {
  todos = [];
  save();
  render();
});

render();
