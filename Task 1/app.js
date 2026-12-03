const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const searchInput = document.getElementById('search-input');
const filterButtons = document.querySelectorAll('.filter-btn');

let tasks = [];
let currentFilter = 'all';
let searchQuery = '';

function createTaskElement(task) {
  const li = document.createElement('li');

  const leftWrapper = document.createElement('div');
  leftWrapper.classList.add('task-left');

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = task.completed;
  checkbox.addEventListener('change', () => {
    task.completed = checkbox.checked;
    renderTasks();
  });

  const span = document.createElement('span');
  span.textContent = task.text; // Безпечно проти XSS
  if (task.completed) {
    span.classList.add('completed');
  }

  const deleteBtn = document.createElement('button');
  deleteBtn.type = 'button';
  deleteBtn.textContent = 'Видалити';
  deleteBtn.classList.add('delete-btn');
  deleteBtn.addEventListener('click', () => {
    tasks = tasks.filter(item => item.id !== task.id);
    renderTasks();
  });

  leftWrapper.append(checkbox, span);
  li.append(leftWrapper, deleteBtn);
  return li;
}

function renderTasks() {
  taskList.replaceChildren();

  const filtered = tasks.filter(task => {
    const matchesStatus =
      currentFilter === 'all' ||
      (currentFilter === 'active' && !task.completed) ||
      (currentFilter === 'completed' && task.completed);
    const matchesSearch = task.text.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const fragment = document.createDocumentFragment();
  filtered.forEach(task => {
    fragment.append(createTaskElement(task));
  });
  taskList.append(fragment);
}

taskForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = taskInput.value.trim();
  if (!text) return;

  tasks.push({
    id: Date.now(),
    text,
    completed: false
  });

  taskInput.value = '';
  renderTasks();
});

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

searchInput.addEventListener('input', (event) => {
  searchQuery = event.target.value.trim();
  renderTasks();
});
