function addTask() {
    const taskInput = document.getElementById("taskinput");
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Por favor, digite uma tarefa...");
        return;
    }

    const li = document.createElement('li');
    li.innerHTML = `
        <span class="task-text">${taskText}</span>
        <button onclick="removeTask(this)">Remover</button>
    `;
    li.querySelector('.task-text').onclick = function () {
        li.classList.toggle('completed');
        saveTasks();
    };
    document.getElementById('taskList').appendChild(li);
    taskInput.value = "";
    saveTasks();
}

function removeTask(btn) {
    btn.parentElement.remove();
    saveTasks();
}

function saveTasks() {
    const tasks = [];
    document.querySelectorAll('#taskList li').forEach(li => {
        tasks.push({
            text: li.querySelector('.task-text').textContent,
            completed: li.classList.contains('completed')
        });
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    tasks.forEach(task => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span class="task-text">${task.text}</span>
            <button onclick="removeTask(this)">Remover</button>
        `;
        if (task.completed) li.classList.add('completed');
        li.querySelector('.task-text').onclick = function () {
            li.classList.toggle('completed');
            saveTasks();
        };
        document.getElementById('taskList').appendChild(li);
    });
}

function removeAllTasks() {
    document.getElementById('taskList').innerHTML = "";
    saveTasks();
}

function removeCompletedTasks() {
    document.querySelectorAll('#taskList li.completed').forEach(li => li.remove());
    saveTasks();
}

window.onload = loadTasks;