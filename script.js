let tasks = {
    todo: [],
    progress: [],
    done: []
};

function saveTasks() {
    localStorage.setItem("kanbanTasks", JSON.stringify(tasks));
}

function loadTasks() {
    const saved = localStorage.getItem("kanbanTasks");
    if (saved) {
        tasks = JSON.parse(saved);
    }
    renderTasks();
}

function addTask() {
    const input = document.getElementById("taskInput");
    const text = input.value.trim();

    if (text === "") {
        alert("Task cannot be empty!");
        return;
    }

    tasks.todo.push(text);
    input.value = "";
    saveTasks();
    renderTasks();
}

function moveTask(from, to, index) {
    const task = tasks[from][index];
    tasks[from].splice(index, 1);
    tasks[to].push(task);
    saveTasks();
    renderTasks();
}

function deleteTask(column, index) {
    tasks[column].splice(index, 1);
    saveTasks();
    renderTasks();
}

function renderTasks() {
    ["todo", "progress", "done"].forEach(column => {
        const container = document.getElementById(column);
        container.innerHTML = "";

        tasks[column].forEach((task, index) => {
            const div = document.createElement("div");
            div.className = "task";
            div.innerHTML = `
                <p>${task}</p>
                ${column !== "todo" ? `<button onclick="moveTask('${column}', 'todo', ${index})">To Do</button>` : ""}
                ${column !== "progress" ? `<button onclick="moveTask('${column}', 'progress', ${index})">In Progress</button>` : ""}
                ${column !== "done" ? `<button onclick="moveTask('${column}', 'done', ${index})">Done</button>` : ""}
                <button onclick="deleteTask('${column}', ${index})">Delete</button>
            `;
            container.appendChild(div);
        });
    });
}

loadTasks();