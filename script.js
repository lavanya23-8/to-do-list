const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const themeSwitch = document.getElementById('themeSwitch');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

/* Save tasks */
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

/* Render tasks */
function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach((task, i) => {
    const li = document.createElement('li');
    li.className = `task-item ${task.completed ? 'completed' : ''}`;
    li.innerHTML = `
      <span onclick="toggleComplete(${i})">${task.name}</span>
      <div class="task-buttons">
        <button class="edit-btn" onclick="editTask(${i})">Edit</button>
        <button class="delete-btn" onclick="deleteTask(${i})">Del</button>
      </div>
    `;
    taskList.appendChild(li);
  });
}

/* Add new task */
function addTask() {
  const taskName = taskInput.value.trim();
  if (!taskName) return;
  tasks.push({ name: taskName, completed: false });
  taskInput.value = '';
  saveTasks();
  renderTasks();
}

/* Toggle complete */
function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

/* Edit task */
function editTask(index) {
  const newName = prompt('Edit your task:', tasks[index].name);
  if (newName !== null && newName.trim() !== '') {
    tasks[index].name = newName.trim();
    saveTasks();
    renderTasks();
  }
}

/* Delete task */
function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

/* Theme toggle */
themeSwitch.addEventListener('change', () => {
  document.body.classList.toggle('dark');
  localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
});

/* Load saved theme */
if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
  themeSwitch.checked = true;
}

/* Event listeners */
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTask();
});

/* Initialize */
renderTasks();
