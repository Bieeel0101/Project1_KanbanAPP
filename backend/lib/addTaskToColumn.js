const { board } = require('./data');

function addTaskToColumn(columnId, title, description) {
  const column = board.columns.find(col => col.id === columnId);
  if (!column) return null;
  const newTask = { id: `task${Date.now()}`, title, description, order: column.tasks.length };
  column.tasks.push(newTask);
  return newTask;
}

module.exports = addTaskToColumn;
