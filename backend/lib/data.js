const board = {
  userId: 'user123',
  columns: [
    {
      id: 'col1',
      title: '📋 To Do',
      order: 0,
      tasks: [
        { id: 'task1', title: 'Implementar login', description: 'Criar tela de login com validação', order: 0 },
        { id: 'task2', title: 'Design responsivo', description: 'Adaptar layout para mobile', order: 1 }
      ]
    },
    {
      id: 'col2',
      title: '⏳ In Progress',
      order: 1,
      tasks: [
        { id: 'task3', title: 'API de tarefas', description: 'Criar endpoints REST', order: 0 }
      ]
    },
    {
      id: 'col3',
      title: '✅ Done',
      order: 2,
      tasks: [
        { id: 'task4', title: 'Setup inicial', description: 'Configurar projeto', order: 0 },
        { id: 'task5', title: 'Database', description: 'Conectar ao MongoDB', order: 1 }
      ]
    }
  ]
};

module.exports = { board };