const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');
const totalCountSpan = document.getElementById('total-count');
const completedCountSpan = document.getElementById('completed-count');
const emptyMsg = document.getElementById('empty-msg');

let tasks = [];

// Update the statistics display
function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    totalCountSpan.textContent = total;
    completedCountSpan.textContent = completed;
    
    // Show/hide empty message
    if (total === 0) {
        emptyMsg.style.display = 'block';
    } else {
        emptyMsg.style.display = 'none';
    }
}

// Render all tasks in the DOM
function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        if (task.completed) li.classList.add('completed');

        li.innerHTML = `
            <span class="task-text">${task.text}</span>
            <div class="actions">
                <button class="complete-btn" onclick="toggleComplete(${index})">
                    ${task.completed ? 'Undo' : 'Done'}
                </button>
                <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
            </div>
        `;
        taskList.appendChild(li);
    });
    updateStats();
}

// Add a new task to the list

function addTask() {
    const text = taskInput.value.trim();
    if (text) {
        tasks.push({ text, completed: false });
        taskInput.value = '';
        addBtn.disabled = true;
        renderTasks();
    }
}

window.toggleComplete = function(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
};


window.deleteTask = function(index) {
    tasks.splice(index, 1);
    renderTasks();
};

// Event Listeners
addBtn.addEventListener('click', addTask);

taskInput.addEventListener('input', () => {
    addBtn.disabled = taskInput.value.trim() === '';
});

taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && taskInput.value.trim() !== '') {
        addTask();
    }
});

// Initial render
renderTasks();
