
/* =====================================
   FOCUSFLOW - TASK MANAGER
   JavaScript Functionality
===================================== */

// 1. Select HTML Elements

const form = document.getElementById("form");
const input = document.getElementById("text");
const list = document.getElementById("list"); 
const count = document.getElementById("count");
const clearButton = document.getElementById("clear-completed");
const filterButtons = document.querySelectorAll(".filter-btn");


// 2. Application State

let tasks = load();
let currentFilter = "all";


// 3. Load Tasks from LocalStorage

function load() {

    try {

        const savedTasks = JSON.parse(
            localStorage.getItem("tasks")
        );

        return Array.isArray(savedTasks) ? savedTasks : [];

    } catch (error) {

        console.log("Unable to load tasks:", error);
        return [];

    }

}


// 4. Save Tasks to LocalStorage

function save() {

    try {

        localStorage.setItem(
            "tasks",
            JSON.stringify(tasks)
        );

    } catch (error) {

        console.log("Unable to save tasks:", error);

    }

}


// 5. Render Tasks on the Page

function render() {

    // Clear the existing task list
    list.innerHTML = "";

    // Apply the selected filter
    let filteredTasks = tasks.filter(function (task) {

        if (currentFilter === "active") {
            return !task.done;
        }

        if (currentFilter === "done") {
            return task.done;
        }

        return true;

    });


    // Display an empty message
    if (filteredTasks.length === 0) {

        const emptyMessage = document.createElement("li");

        emptyMessage.textContent =
            tasks.length === 0
                ? "No tasks yet. Add your first task!"
                : "No tasks found.";

        emptyMessage.style.color = "#929292";
        emptyMessage.style.justifyContent = "center";

        list.appendChild(emptyMessage);

    }


    // Create each task element
    filteredTasks.forEach(function (task) {

        const li = document.createElement("li");

        li.dataset.id = task.id;

        if (task.done) {
            li.classList.add("done");
        }


        // Task text
        const label = document.createElement("span");

        label.textContent = task.text;


        // Complete / Undo button
        const toggleButton = document.createElement("button");

        toggleButton.textContent = task.done ? "Undo" : "Done";

        toggleButton.dataset.action = "toggle";


        // Delete button
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.dataset.action = "delete";


        // Add elements to the task
        li.append(label, toggleButton, deleteButton);

        // Add task to the list
        list.appendChild(li);

    });


    // Update remaining task counter
    const remainingTasks = tasks.filter(function (task) {

        return !task.done;

    }).length;

    count.textContent = remainingTasks + " left";

}


// 6. Add New Tasks

form.addEventListener("submit", function (event) {

    // Prevent page refresh
    event.preventDefault();

    // Get user input
    const taskText = input.value.trim();

    // Reject empty tasks
    if (taskText === "") {
        return;
    }

    // Create a new task object
    const newTask = {

        id: Date.now(),
        text: taskText,
        done: false

    };

    // Add task to the array
    tasks.push(newTask);

    // Clear input field
    input.value = "";

    // Save and update the page
    save();
    render();

});


// 7. Complete and Delete Tasks

list.addEventListener("click", function (event) {

    // Find the clicked action button
    const button = event.target.closest("button");

    if (!button || !list.contains(button)) {
        return;
    }

    const action = button.dataset.action;

    const taskElement = button.closest("li");

    if (!taskElement) {
        return;
    }

    const taskId = Number(taskElement.dataset.id);


    // Delete task
    if (action === "delete") {

        tasks = tasks.filter(function (task) {

            return task.id !== taskId;

        });

    }


    // Complete or undo task
    if (action === "toggle") {

        tasks.forEach(function (task) {

            if (task.id === taskId) {

                task.done = !task.done;

            }

        });

    }


    // Save and update
    save();
    render();

});


// 8. Filter Tasks

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Get selected filter
        currentFilter = button.dataset.filter;

        // Update active button
        filterButtons.forEach(function (btn) {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        // Display filtered tasks
        render();

    });

});


// 9. Clear Completed Tasks

clearButton.addEventListener("click", function () {

    // Keep only incomplete tasks
    tasks = tasks.filter(function (task) {

        return !task.done;

    });

    // Save and update
    save();
    render();

});


// 10. Start the Application

render();
