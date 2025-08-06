const { v4: uuidv4 } = require('uuid');

const Store = {
  users: [],
  boards: [],
  tasks: []
};

function createUser({ id, name, email, passwordHash }) {
  const user = { id, name, email, passwordHash, createdAt: new Date().toISOString() };
  Store.users.push(user);
  return user;
}

function findUserByEmail(email) {
  return Store.users.find(u => u.email === email);
}

function findUserById(id) {
  return Store.users.find(u => u.id === id);
}

function createBoard({ userId, title }) {
  const board = { id: uuidv4(), userId, title, createdAt: new Date().toISOString() };
  Store.boards.push(board);
  return board;
}

function getBoardsByUser(userId) {
  return Store.boards.filter(b => b.userId === userId);
}

function getBoardById(id) {
  return Store.boards.find(b => b.id === id);
}

function updateBoard(id, data) {
  const b = Store.boards.find(x => x.id === id);
  if (!b) return null;
  Object.assign(b, data);
  return b;
}

function deleteBoard(id) {
  const idx = Store.boards.findIndex(x => x.id === id);
  if (idx === -1) return false;
  Store.tasks = Store.tasks.filter(t => t.boardId !== id);
  Store.boards.splice(idx, 1);
  return true;
}

function createTask({ boardId, title, description, dueDate }) {
  const task = { id: uuidv4(), boardId, title, description: description || '', status: 'pending', dueDate: dueDate || null, createdAt: new Date().toISOString() };
  Store.tasks.push(task);
  return task;
}

function getTasksByBoard(boardId) {
  return Store.tasks.filter(t => t.boardId === boardId);
}

function getTaskById(id) {
  return Store.tasks.find(t => t.id === id);
}

function updateTask(id, data) {
  const t = Store.tasks.find(x => x.id === id);
  if (!t) return null;
  Object.assign(t, data);
  return t;
}

function deleteTask(id) {
  const idx = Store.tasks.findIndex(x => x.id === id);
  if (idx === -1) return false;
  Store.tasks.splice(idx, 1);
  return true;
}

module.exports = {
  Store,
  createUser,
  findUserByEmail,
  findUserById,
  createBoard,
  getBoardsByUser,
  getBoardById,
  updateBoard,
  deleteBoard,
  createTask,
  getTasksByBoard,
  getTaskById,
  updateTask,
  deleteTask
};
