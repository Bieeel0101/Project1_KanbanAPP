const { board } = require('./data');

function moveTask(taskId, sourceColId, destColId, destIndex) {
  const sourceCol = board.columns.find(col => col.id === sourceColId);
  const destCol = board.columns.find(col => col.id === destColId);
  if (!sourceCol || !destCol) return { error: 'coluna_not_found' };
  const taskIndex = sourceCol.tasks.findIndex(t => t.id === taskId);
  if (taskIndex === -1) return { error: 'task_not_found' };
  const [task] = sourceCol.tasks.splice(taskIndex, 1);
  destCol.tasks.splice(destIndex, 0, task);
  return { message: 'ok', task };
}

module.exports = moveTask;
