const { Store, createUser, createBoard, createTask } = require('./store');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

module.exports = async function initDemo() {
  if (Store.users.length === 0) {
    const id = uuidv4();
    const passwordHash = bcrypt.hashSync('Demopass123', 10);
    createUser({ id, name: 'Demo User', email: 'demo@taskboard.test', passwordHash });
    const board1 = createBoard({ userId: id, title: 'Personal' });
    const board2 = createBoard({ userId: id, title: 'Work' });
    createTask({ boardId: board1.id, title: 'Buy groceries', description: 'Milk, bread, eggs', dueDate: null });
    createTask({ boardId: board2.id, title: 'Finish assignment', description: 'Complete full stack taskboard', dueDate: null });
    console.log('Demo user created: demo@taskboard.test / Demopass123');
  }
}
