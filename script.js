let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        const taskTop = document.createElement("div");
        taskTop.className = "task-top";

        const span = document.createElement("span");
        span.textContent = task.text;
        if (task.completed) {
            span.classList.add("completed");
        }

        const actions = document.createElement("div");
        actions.className = "actions";

        const completeBtn = document.createElement("button");
        completeBtn.textContent = "✔";
        completeBtn.onclick = function () {
            toggleComplete(index);
        };

        const editBtn = document.createElement("button");
        editBtn.textContent = "✏";
        editBtn.onclick = function () {
            editTask(index);
        };

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "🗑";
        deleteBtn.onclick = function () {
            deleteTask(index);
        };

        actions.appendChild(completeBtn);
        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        taskTop.appendChild(span);
        taskTop.appendChild(actions);

        const date = document.createElement("small");
        date.textContent = "📅 " + (task.dateTime || "No date");

        li.appendChild(taskTop);
        li.appendChild(date);

        taskList.appendChild(li);
    });

    saveTasks();
}

function addTask() {
    const text = document.getElementById("taskInput").value;
    const dateTime = document.getElementById("taskDateTime").value;

    if (text.trim() === "") {
        alert("Enter a task");
        return;
    }

    tasks.push({
        text: text,
        dateTime: dateTime,
        completed: false
    });

    document.getElementById("taskInput").value = "";
    document.getElementById("taskDateTime").value = "";

    renderTasks();
}

function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

function editTask(index) {
    const newText = prompt("Edit task:", tasks[index].text);
    if (newText !== null && newText.trim() !== "") {
        tasks[index].text = newText;
        renderTasks();
    }
}

renderTasks();
