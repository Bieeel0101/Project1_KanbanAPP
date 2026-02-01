const { board } = require('./data');

function deleteTaskById(taskId) {
  for (let column of board.columns) {
    const taskIndex = column.tasks.findIndex(t => t.id === taskId);
    if (taskIndex !== -1) {
      column.tasks.splice(taskIndex, 1);
      return true;
    }
  }
  return false;
}

module.exports = deleteTaskById;
