// ── State ──────────────────────────────────────────────────────────
let tasks = JSON.parse(localStorage.getItem('taskflow-tasks')) || [];
let currentFilter = 'all';

// ── DOM References ─────────────────────────────────────────────────
const taskInput     = document.getElementById('taskInput');
const addBtn        = document.getElementById('addBtn');
const taskList      = document.getElementById('taskList');
const emptyState    = document.getElementById('emptyState');
const clearBtn      = document.getElementById('clearCompleted');
const totalChip     = document.getElementById('totalChip');
const doneChip      = document.getElementById('doneChip');
const pendingChip   = document.getElementById('pendingChip');
const filterBtns    = document.querySelectorAll('.filter-btn');

// ── Save to localStorage ───────────────────────────────────────────
function saveTasks() {
  localStorage.setItem('taskflow-tasks', JSON.stringify(tasks));
}

// ── Generate a simple unique ID ────────────────────────────────────
function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

// ── Add Task ───────────────────────────────────────────────────────
function addTask() {
  const text = taskInput.value.trim();
  if (!text) {
    taskInput.focus();
    taskInput.classList.add('shake');
    taskInput.addEventListener('animationend', () => taskInput.classList.remove('shake'), { once: true });
    return;
  }

  const task = { id: uid(), text, completed: false };
  tasks.unshift(task); // newest first
  saveTasks();
  taskInput.value = '';
  taskInput.focus();
  render();
}

// ── Toggle Complete ────────────────────────────────────────────────
function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  if (task) {
    task.completed = !task.completed;
    saveTasks();
    render();
  }
}

// ── Delete Task ────────────────────────────────────────────────────
function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  render();
}

// ── Clear All Completed ────────────────────────────────────────────
function clearCompleted() {
  tasks = tasks.filter(t => !t.completed);
  saveTasks();
  render();
}

// ── Filter Tasks ───────────────────────────────────────────────────
function getFilteredTasks() {
  if (currentFilter === 'completed') return tasks.filter(t => t.completed);
  if (currentFilter === 'pending')   return tasks.filter(t => !t.completed);
  return tasks;
}

// ── Build a single <li> element ────────────────────────────────────
function createTaskElement(task) {
  const li = document.createElement('li');
  li.classList.add('task-item');
  if (task.completed) li.classList.add('completed');
  li.dataset.id = task.id;

  // Check button
  const checkBtn = document.createElement('button');
  checkBtn.classList.add('check-btn');
  checkBtn.setAttribute('aria-label', task.completed ? 'Mark incomplete' : 'Mark complete');
  checkBtn.textContent = '✓';
  checkBtn.addEventListener('click', () => toggleTask(task.id));

  // Task text
  const span = document.createElement('span');
  span.classList.add('task-text');
  span.textContent = task.text;

  // Delete button
  const delBtn = document.createElement('button');
  delBtn.classList.add('delete-btn');
  delBtn.setAttribute('aria-label', 'Delete task');
  delBtn.textContent = '✕';
  delBtn.addEventListener('click', () => deleteTask(task.id));

  li.appendChild(checkBtn);
  li.appendChild(span);
  li.appendChild(delBtn);

  return li;
}

// ── Update Stats Chips ─────────────────────────────────────────────
function updateStats() {
  const total     = tasks.length;
  const done      = tasks.filter(t => t.completed).length;
  const pending   = total - done;

  totalChip.textContent   = `${total} Total`;
  doneChip.textContent    = `${done} Done`;
  pendingChip.textContent = `${pending} Pending`;
}

// ── Render ─────────────────────────────────────────────────────────
function render() {
  taskList.innerHTML = '';
  const filtered = getFilteredTasks();

  if (filtered.length === 0) {
    emptyState.style.display = 'block';
  } else {
    emptyState.style.display = 'none';
    filtered.forEach(task => taskList.appendChild(createTaskElement(task)));
  }

  // Show clear-completed button only if there are completed tasks
  const hasCompleted = tasks.some(t => t.completed);
  clearBtn.style.display = hasCompleted ? 'block' : 'none';

  updateStats();
}

// ── Event Listeners ────────────────────────────────────────────────

// Add button click
addBtn.addEventListener('click', addTask);

// Enter key in input
taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
});

// Filter buttons
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    render();
  });
});

// Clear completed
clearBtn.addEventListener('click', clearCompleted);

// ── Shake animation (inline, no extra CSS file needed) ─────────────
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake {
    0%,100% { transform: translateX(0); }
    20%      { transform: translateX(-6px); }
    40%      { transform: translateX(6px); }
    60%      { transform: translateX(-4px); }
    80%      { transform: translateX(4px); }
  }
  .shake { animation: shake 0.35s ease; border-color: #ff6b6b !important; }
`;
document.head.appendChild(shakeStyle);

// ── Initial render ─────────────────────────────────────────────────
render();
