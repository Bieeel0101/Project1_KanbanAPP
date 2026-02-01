const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

const getBoard = require('./lib/getBoard');
const addTaskToColumn = require('./lib/addTaskToColumn');
const moveTask = require('./lib/moveTask');
const deleteTaskById = require('./lib/deleteTaskById');

app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend/public')));

// Endpoints
app.get('/api/board', (req, res) => res.json(getBoard()));

app.post('/api/task', (req, res) => {
  const { columnId, title, description } = req.body;
  const task = addTaskToColumn(columnId, title, description);
  if (!task) return res.status(404).json({ error: 'Coluna não encontrada' });
  res.json(task);
});

app.put('/api/task/move', (req, res) => {
  const { taskId, sourceColId, destColId, destIndex } = req.body;
  const result = moveTask(taskId, sourceColId, destColId, destIndex);
  if (result.error === 'coluna_not_found') return res.status(404).json({ error: 'Coluna não encontrada' });
  if (result.error === 'task_not_found') return res.status(404).json({ error: 'Tarefa não encontrada' });
  res.json(result);
});

app.delete('/api/task/:taskId', (req, res) => {
  const { taskId } = req.params;
  const ok = deleteTaskById(taskId);
  if (!ok) return res.status(404).json({ error: 'Tarefa não encontrada' });
  res.json({ message: 'Tarefa deletada' });
});

app.listen(PORT, () => {
  console.log(`\n🚀 Kanban App rodando em http://localhost:${PORT}`);
  console.log(`📊 Acesse http://localhost:${PORT} para ver o quadro\n`);
});
