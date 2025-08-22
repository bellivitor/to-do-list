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
        <button onclick="completeTask(this)">Concluir</button>
        <img src="lixo.png" alt="Remover" class="remove-btn" onclick="removeTaskIcon(this)">
    `;
    li.querySelector('.task-text').onclick = function () {
        li.classList.toggle('completed');
        saveTasks();
    };
    document.getElementById('taskList').appendChild(li);
    taskInput.value = "";
    saveTasks();
}

function completeTask(btn) {
    const li = btn.parentElement;
    li.classList.add('completed');
    saveTasks();
}

function removeTaskIcon(img) {
    img.parentElement.remove();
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
            <button onclick="completeTask(this)">Concluir</button>
            <img src="lixo.png" alt="Remover" class="remove-btn" onclick="removeTaskIcon(this)">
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

function removeUncompletedTasks() {
    document.querySelectorAll('#taskList li:not(.completed)').forEach(li => li.remove());
    saveTasks();
}

function completeAllTasks() {
    document.querySelectorAll('#taskList li').forEach(li => {
        li.classList.add('completed');
    });
    saveTasks();
}

window.onload = loadTasks;