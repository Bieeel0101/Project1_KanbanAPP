const API_BASE = '/api';

async function apiFetchBoard() {
  const res = await fetch(`${API_BASE}/board`);
  return res.json();
}

async function apiAddTask(columnId, title, description) {
  const res = await fetch(`${API_BASE}/task`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ columnId, title, description }),
  });
  return res.json();
}

async function apiMoveTask(taskId, sourceColumnId, destinationColumnId, destinationIndex) {
  const res = await fetch(`${API_BASE}/task/move`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ taskId, sourceColumnId, destinationColumnId, destinationIndex }),
  });
  return res.json();
}

async function apiDeleteTask(taskId) {
  const res = await fetch(`${API_BASE}/task/${taskId}`, { method: 'DELETE' });
  return res.json();
}

function createTaskElement(task) {
  const el = document.createElement('div');
  el.className = 'task';
  el.draggable = true;
  el.dataset.taskId = task.id;

  const title = document.createElement('div');
  title.className = 'task-title';
  title.textContent = task.title;

  const desc = document.createElement('div');
  desc.className = 'task-description';
  desc.textContent = task.description || '';

  const del = document.createElement('button');
  del.className = 'task-delete';
  del.textContent = 'Delete';
  del.addEventListener('click', async (e) => {
    e.stopPropagation();
    await apiDeleteTask(task.id);
    loadBoard();
  });

  el.appendChild(title);
  el.appendChild(desc);
  el.appendChild(del);

  el.addEventListener('dragstart', (ev) => {
    ev.dataTransfer.setData('text/plain', JSON.stringify({ taskId: task.id }));
    ev.dataTransfer.effectAllowed = 'move';
  });

  return el;
}

function createColumnElement(column) {
  const col = document.createElement('div');
  col.className = 'column';
  col.dataset.columnId = column.id;

  const header = document.createElement('div');
  header.className = 'column-header';
  header.textContent = column.title;

  const content = document.createElement('div');
  content.className = 'column-content';
  content.addEventListener('dragover', (e) => e.preventDefault());
  content.addEventListener('drop', async (e) => {
    e.preventDefault();
    const payload = JSON.parse(e.dataTransfer.getData('text/plain'));
    const taskId = payload.taskId;
    const sourceColumnId = payload.sourceColumnId || null;
    const destColumnId = column.id;
    await apiMoveTask(taskId, sourceColumnId, destColumnId, 0);
    loadBoard();
  });

  const tasks = column.tasks.map(createTaskElement);
  tasks.forEach(t => content.appendChild(t));

  const form = document.createElement('div');
  form.className = 'add-task-form';
  form.innerHTML = `
    <input class="new-title" placeholder="Task title" />
    <textarea class="new-desc" placeholder="Task description"></textarea>
    <button class="add-btn">Add Task</button>
  `;
  form.querySelector('.add-btn').addEventListener('click', async () => {
    const title = form.querySelector('.new-title').value.trim();
    const desc = form.querySelector('.new-desc').value.trim();
    if (!title) return alert('Title required');
    await apiAddTask(column.id, title, desc);
    loadBoard();
  });

  col.appendChild(header);
  col.appendChild(content);
  col.appendChild(form);
  return col;
}

async function renderBoard(board) {
  const container = document.querySelector('#board');
  container.innerHTML = '';
  board.columns.forEach(col => {
    const colEl = createColumnElement(col);
    container.appendChild(colEl);
  });
}

async function loadBoard() {
  const board = await apiFetchBoard();
  await renderBoard(board);
}

function init() {
  loadBoard();
}

window.addEventListener('DOMContentLoaded', init);
