const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTask");

let draggedTask = null;

function createTask(text) {
    const task = document.createElement("div");
    task.classList.add("task");
    task.draggable = true;
    task.textContent = text;

    task.addEventListener("dragstart", () => {
        draggedTask = task;
        task.classList.add("dragging");
    });

    task.addEventListener("dragend", () => {
        task.classList.remove("dragging");
    });

    return task;
}

addTaskBtn.addEventListener("click", () => {
    const text = taskInput.value.trim();

    if (!text) return;

    document.getElementById("todo").appendChild(createTask(text));
    taskInput.value = "";
});

document.querySelectorAll(".task-list").forEach(list => {
    list.addEventListener("dragover", e => {
        e.preventDefault();
        list.classList.add("over");
    });

    list.addEventListener("dragleave", () => {
        list.classList.remove("over");
    });

    list.addEventListener("drop", () => {
        list.classList.remove("over");

        if (draggedTask) {
            list.appendChild(draggedTask);
        }
    });
});

["Learn JavaScript", "Build Portfolio", "Practice DSA"].forEach(task => {
    document.getElementById("todo").appendChild(createTask(task));
});