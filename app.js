(() => {
  const STORAGE_KEY = "tiny-tasks.v1";

  const form = document.getElementById("new-task-form");
  const input = document.getElementById("new-task-input");
  const list = document.getElementById("task-list");
  const countEl = document.getElementById("task-count");
  const emptyState = document.getElementById("empty-state");
  const clearDoneBtn = document.getElementById("clear-done");
  const filterBtns = document.querySelectorAll(".filter-btn");

  let tasks = load();
  let filter = "all"; // all | active | done

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  function addTask(title) {
    tasks.unshift({
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()),
      title,
      done: false,
      createdAt: Date.now(),
    });
    save();
    render();
  }

  function toggleTask(id) {
    const task = tasks.find((t) => t.id === id);
    if (task) {
      task.done = !task.done;
      save();
      render();
    }
  }

  function deleteTask(id) {
    tasks = tasks.filter((t) => t.id !== id);
    save();
    render();
  }

  function renameTask(id, title) {
    const task = tasks.find((t) => t.id === id);
    const trimmed = title.trim();
    if (task && trimmed) {
      task.title = trimmed;
      save();
    }
    render();
  }

  function visibleTasks() {
    if (filter === "active") return tasks.filter((t) => !t.done);
    if (filter === "done") return tasks.filter((t) => t.done);
    return tasks;
  }

  function startEditing(li, task) {
    const titleEl = li.querySelector(".title");
    const edit = document.createElement("input");
    edit.type = "text";
    edit.className = "edit-input";
    edit.value = task.title;
    edit.maxLength = 200;
    titleEl.replaceWith(edit);
    edit.focus();
    edit.setSelectionRange(edit.value.length, edit.value.length);

    let finished = false;
    const finish = (commit) => {
      if (finished) return;
      finished = true;
      if (commit) renameTask(task.id, edit.value);
      else render();
    };

    edit.addEventListener("blur", () => finish(true));
    edit.addEventListener("keydown", (e) => {
      if (e.key === "Enter") finish(true);
      if (e.key === "Escape") finish(false);
    });
  }

  function render() {
    list.textContent = "";

    for (const task of visibleTasks()) {
      const li = document.createElement("li");
      li.className = "task" + (task.done ? " done" : "");

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = task.done;
      checkbox.setAttribute("aria-label", "Mark task done");
      checkbox.addEventListener("change", () => toggleTask(task.id));

      const title = document.createElement("span");
      title.className = "title";
      title.textContent = task.title;
      title.title = "Double-click to edit";
      title.addEventListener("dblclick", () => startEditing(li, task));

      const del = document.createElement("button");
      del.className = "delete-btn";
      del.textContent = "×";
      del.setAttribute("aria-label", "Delete task");
      del.addEventListener("click", () => deleteTask(task.id));

      li.append(checkbox, title, del);
      list.appendChild(li);
    }

    const remaining = tasks.filter((t) => !t.done).length;
    countEl.textContent =
      tasks.length === 0 ? "" : `${remaining} task${remaining === 1 ? "" : "s"} left`;
    emptyState.hidden = tasks.length !== 0;
    clearDoneBtn.hidden = !tasks.some((t) => t.done);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = input.value.trim();
    if (title) {
      addTask(title);
      input.value = "";
    }
    input.focus();
  });

  clearDoneBtn.addEventListener("click", () => {
    tasks = tasks.filter((t) => !t.done);
    save();
    render();
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      render();
    });
  });

  render();
})();
