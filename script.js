document.addEventListener("DOMContentLoaded", loadTasks);

const taskInput = document.getElementById("task-input");
const taskCategory = document.getElementById("task-category");
const addTaskBtn = document.getElementById("add-task");
const taskList = document.getElementById("task-list");
const searchTask = document.getElementById("search-task");
const darkModeToggle = document.getElementById("dark-mode-toggle");
const markAllBtn = document.getElementById("mark-all");
const clearCompletedBtn = document.getElementById("clear-completed");

addTaskBtn.addEventListener("click", addTask);
searchTask.addEventListener("input", filterTasks);
darkModeToggle.addEventListener("click", toggleDarkMode);
markAllBtn.addEventListener("click", markAllComplete);
clearCompletedBtn.addEventListener("click", clearCompleted);

function addTask() {
    const taskText = taskInput.value.trim();
    const category = taskCategory.value;
    if (!taskText) return;

    const task = { text: taskText, category, date: new Date().toLocaleString() };
    createTaskElement(task);
    saveTask(task);

    taskInput.value = "";
}

function createTaskElement(task) {
    const li = document.createElement("li");

    const taskInfo = document.createElement("div");
    taskInfo.classList.add("task-info");

    const taskName = document.createElement("span");
    taskName.textContent = `${task.text} (${task.category})`;

    const taskMeta = document.createElement("span");
    taskMeta.classList.add("task-meta");
    taskMeta.textContent = `Added: ${task.date}`;

    taskInfo.appendChild(taskName);
    taskInfo.appendChild(taskMeta);

    li.appendChild(taskInfo);

    li.addEventListener("click", () => li.classList.toggle("completed"));

    const buttonDiv = document.createElement("div");
    buttonDiv.classList.add("task-buttons");

    // Edit button
    const editBtn = document.createElement("button");
    editBtn.textContent = "✏ Edit";
    editBtn.style.background = "#ffc107";
    editBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const newText = prompt("Edit task:", task.text);
        if (newText) {
            taskName.textContent = `${newText} (${task.category})`;
            updateTask(task.text, newText);
            task.text = newText;
        }
    });

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑 Delete";
    deleteBtn.style.background = "red";
    deleteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        taskList.removeChild(li);
        removeTask(task.text);
    });

    buttonDiv.appendChild(editBtn);
    buttonDiv.appendChild(deleteBtn);
    li.appendChild(buttonDiv);

    taskList.appendChild(li);
}

function saveTask(task) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => createTaskElement(task));
}

function removeTask(taskText) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = tasks.filter(t => t.text !== taskText);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateTask(oldText, newText) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const index = tasks.findIndex(t => t.text === oldText);
    if (index > -1) {
        tasks[index].text = newText;
    }
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function filterTasks() {
    const searchText = searchTask.value.toLowerCase();
    document.querySelectorAll("#task-list li").forEach(task => {
        const taskName = task.querySelector(".task-info span").textContent.toLowerCase();
        task.style.display = taskName.includes(searchText) ? "" : "none";
    });
}

function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
    darkModeToggle.textContent = document.body.classList.contains("dark-mode") ? "☀ Light Mode" : "🌙 Dark Mode";
}

function markAllComplete() {
    document.querySelectorAll("#task-list li").forEach(task => task.classList.add("completed"));
}

function clearCompleted() {
    document.querySelectorAll("#task-list li.completed").forEach(task => {
        taskList.removeChild(task);
    });
}
