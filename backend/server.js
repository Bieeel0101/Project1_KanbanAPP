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

// Endpoints usando módulos separados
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

// Servidor
app.listen(PORT, () => {
  console.log(`\n🚀 Kanban App rodando em http://localhost:${PORT}`);
  console.log(`📊 Acesse http://localhost:${PORT} para ver o quadro\n`);
});


});  
console.log(`📊 Acesse http://localhost:${PORT} para ver o quadro\n`);  
console.log(`\n🚀 Kanban App rodando em http://localhost:${PORT}`);
app.listen(PORT, () => {// Servidor});n  res.status(404).json({ error: "Tarefa não encontrada" });  
}   
 }      
return res.json({ message: "Tarefa deletada" });     
 column.tasks.splice(taskIndex, 1);    
if (taskIndex !== -1) {    
    const taskIndex = column.tasks.findIndex(t => t.id === taskId);
n  
for (let column of board.columns) {  
    const { taskId } = req.params;app.delete('/api/task/:taskId', (req, res) => {});  
            res.json({ message: "Tarefa deletada com sucesso" });  }   
            return res.status(404).json({ error: "Tarefa não encontrada" });  
        if (taskIndex === -1) {  const taskIndex = sourceCol.tasks.findIndex(t => t.id === taskId);  }    
            return res.status(404).json({ error: "Tarefa não encontrada" }); 
        if (!sourceCol || !destCol) {  
            const destCol = board.columns.find(col => col.id === destColId);  
            const sourceCol = board.columns.find(col => col.id === sourceColId);   
    const { taskId, sourceColId, destColId, destIndex } = req.body;app.put('/api/task/move', (req, res) => {});  
                res.json(newTask);  
                column.tasks.push(newTask);  };    
                order: column.tasks.length    description,    title,    id: `task${Date.now()}`,  
                const newTask = {  }    
                    return res.status(404).json({ error: "Coluna não encontrada" });  
                if (!column) {n  