import { v4 as uuidv4 } from 'uuid'

const STORAGE_KEY = 'todo_app_tasks_v1'

function loadTasks() {
  const raw = localStorage.getItem(STORAGE_KEY)
  return raw ? JSON.parse(raw) : []
}

function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

export async function getAllTasks() {
  return loadTasks()
}

export async function createTask(payload) {
  const tasks = loadTasks()
  const now = new Date().toISOString()
  const task = {
    id: uuidv4(),
    title: payload.title || 'Untitled',
    description: payload.description || '',
    dueDate: payload.dueDate || null,
    priority: payload.priority || 'low',
    status: 'pending',
    createdAt: now,
    updatedAt: now
  }
  tasks.unshift(task)
  saveTasks(tasks)
  return task
}

export async function updateTask(id, updates) {
  const tasks = loadTasks()
  const idx = tasks.findIndex(t => t.id === id)
  if (idx === -1) throw new Error('Task not found')
  const updated = { ...tasks[idx], ...updates, updatedAt: new Date().toISOString() }
  tasks[idx] = updated
  saveTasks(tasks)
  return updated
}

export async function deleteTask(id) {
  let tasks = loadTasks()
  tasks = tasks.filter(t => t.id !== id)
  saveTasks(tasks)
  return true
}
