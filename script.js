let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function formatDate(dateTime) {
    if (!dateTime) return "No due date";
    const date = new Date(dateTime);
    const options = { 
        month: 'short', 
        day: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit' 
    };
    return date.toLocaleDateString('en-US', options);
}

function renderTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.innerHTML = `
            <div class="empty-state">
                <span>📝</span>
                <p>No tasks yet. Add your first task above!</p>
            </div>
        `;
        return;
    }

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
        completeBtn.textContent = "✓";
        completeBtn.title = task.completed ? "Mark incomplete" : "Mark complete";
        completeBtn.onclick = function () {
            toggleComplete(index);
        };

        const editBtn = document.createElement("button");
        editBtn.textContent = "✎";
        editBtn.title = "Edit task";
        editBtn.onclick = function () {
            editTask(index);
        };

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "✕";
        deleteBtn.title = "Delete task";
        deleteBtn.onclick = function () {
            deleteTask(index);
        };

        actions.appendChild(completeBtn);
        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        taskTop.appendChild(span);
        taskTop.appendChild(actions);

        const date = document.createElement("div");
        date.className = "date-display";
        date.innerHTML = `📅 ${formatDate(task.dateTime)}`;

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
        alert("Please enter a task");
        return;
    }

    tasks.unshift({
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
    if (confirm("Are you sure you want to delete this task?")) {
        tasks.splice(index, 1);
        renderTasks();
    }
}

function editTask(index) {
    const newText = prompt("Edit task:", tasks[index].text);
    if (newText !== null && newText.trim() !== "") {
        tasks[index].text = newText;
        renderTasks();
    }
}

// Allow adding task with Enter key
document.getElementById("taskInput").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        addTask();
    }
});

renderTasks();
