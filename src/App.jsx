import React, { useEffect, useState } from 'react'
import * as api from './api'

export default function App() {
  const [tasks, setTasks] = useState([])
  const [form, setForm] = useState({ title: '', description: '', dueDate: '', priority: 'low' })

  useEffect(() => {
    api.getAllTasks().then(setTasks)
  }, [])

  async function handleCreate(e) {
    e.preventDefault()
    if (!form.title.trim()) return alert('Title required!')
    const created = await api.createTask(form)
    setTasks(prev => [created, ...prev])
    setForm({ title: '', description: '', dueDate: '', priority: 'low' })
  }

  async function toggleComplete(task) {
    const updated = await api.updateTask(task.id, {
      status: task.status === 'completed' ? 'pending' : 'completed'
    })
    setTasks(prev => prev.map(t => t.id === updated.id ? updated : t))
  }

  async function handleDelete(id) {
    await api.deleteTask(id)
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  return (
    <div className="app-container">
      <h1>To-Do List</h1>
      <form onSubmit={handleCreate}>
        <input
          type="text"
          placeholder="Task title"
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
        />
        <textarea
          placeholder="Description"
          value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })}
        />
        <input
          type="date"
          value={form.dueDate}
          onChange={e => setForm({ ...form, dueDate: e.target.value })}
        />
        <select
          value={form.priority}
          onChange={e => setForm({ ...form, priority: e.target.value })}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button type="submit">Add Task</button>
      </form>

      <ul className="task-list">
        {tasks.map(task => (
          <li key={task.id} className={task.status === 'completed' ? 'done' : ''}>
            <input
              type="checkbox"
              checked={task.status === 'completed'}
              onChange={() => toggleComplete(task)}
            />
            <span>{task.title} ({task.priority})</span>
            <button onClick={() => handleDelete(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
