document.getElementById("things-todo").addEventListener("submit", function(e) {
    e.preventDefault();

    const taskInput = document.getElementById("todo-input");
    const dateInput = document.getElementById("date-input");
    const task = taskInput.value.trim();
    const date = dateInput.value;

    if (task === "" || date === "") {
        alert("Please enter your task and the date first");
        return;
    }

    const li = document.createElement("li");
    li.textContent = `${task} - ${date}`;

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.onclick = () => li.remove();

    li.appendChild(delBtn);
    document.getElementById("todo-list").appendChild(li);

    taskInput.value = "";
    dateInput.value = "";
});

document.getElementById("filter-input").addEventListener("input", function() {
    const filter = this.value.toLowerCase();
    const tasks = document.querySelectorAll("#todo-list li");
    let taskCount = 0;

    tasks.forEach(task => {
        const text = task.textContent.toLowerCase();
        if (text.includes(filter)) {
            task.style.display = "";
            taskCount++;
        }
        else {
            task.style.display = "none"
        }
    });

    const taskNotFound = document.getElementById("not-found");
    taskNotFound.style.display = taskCount === 0 ? "block" : "none";
});