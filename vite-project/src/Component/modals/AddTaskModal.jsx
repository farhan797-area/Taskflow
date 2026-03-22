import React, { useState } from 'react'
import { useBoardContext } from '../../Context/BoardContext'

const LABEL_COLORS = [
  { id: 'frontend', label: 'Frontend', bg: '#0052cc' },
  { id: 'backend',  label: 'Backend',  bg: '#6554c0' },
  { id: 'bug',      label: 'Bug',      bg: '#ff5630' },
  { id: 'feature',  label: 'Feature',  bg: '#36b37e' },
  { id: 'design',   label: 'Design',   bg: '#ff8b00' },
  { id: 'testing',  label: 'Testing',  bg: '#00b8d9' },
  { id: 'docs',     label: 'Docs',     bg: '#97a0af' },
  { id: 'urgent',   label: 'Urgent',   bg: '#de350b' },
]

export default function AddTaskModal({ onClose, boardId, columnId, editTask }) {
  const { addTask, updateTask } = useBoardContext()

  const [title, setTitle]         = useState(editTask?.title || '')
  const [description, setDesc]    = useState(editTask?.description || '')
  const [priority, setPriority]   = useState(editTask?.priority || 'medium')
  const [dueDate, setDueDate]     = useState(editTask?.dueDate || '')
  const [assignee, setAssignee]   = useState(editTask?.assignee || '')
  const [labels, setLabels]       = useState(editTask?.labels || [])
  const [errors, setErrors]       = useState({})

  const toggleLabel = (id) => {
    setLabels(prev => prev.includes(id) ? prev.filter(l => l !== id) : [...prev, id])
  }

  const validate = () => {
    const e = {}
    if (!title.trim()) e.title = 'Task title is required'
    if (title.trim().length > 100) e.title = 'Max 100 characters'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const e2 = validate()
    if (Object.keys(e2).length) { setErrors(e2); return }

    const taskData = {
      title: title.trim(),
      description: description.trim(),
      priority,
      dueDate,
      assignee: assignee.trim(),
      labels,
    }

    if (editTask) {
      updateTask(boardId, columnId, editTask.id, taskData)
    } else {
      addTask(boardId, columnId, taskData)
    }
    onClose(true)
  }

  const priorityStyle = (p) => {
    const base = 'priority-option'
    if (priority !== p) return base
    return `${base} selected-${p}`
  }

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal modal-large">
        <div className="modal-header">
          <h2 className="modal-title">{editTask ? '✏️ Edit Task' : '➕ Add New Task'}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {/* Title */}
            <div className="form-group">
              <label className="form-label">Task Title *</label>
              <input
                className={`form-input ${errors.title ? 'error' : ''}`}
                placeholder="What needs to be done?"
                value={title}
                onChange={e => { setTitle(e.target.value); setErrors({}) }}
                autoFocus
                maxLength={100}
              />
              {errors.title && <p className="form-error">{errors.title}</p>}
            </div>

            {/* Description */}
            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea
                className="form-textarea"
                placeholder="Add more details about this task..."
                value={description}
                onChange={e => setDesc(e.target.value)}
                rows={3}
              />
            </div>

            {/* Priority & Due Date */}
            <div className="form-row">
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Priority</label>
                <div className="priority-options">
                  {['high', 'medium', 'low'].map(p => (
                    <div key={p} className={priorityStyle(p)} onClick={() => setPriority(p)}>
                      {p === 'high' ? '🔴' : p === 'medium' ? '🟡' : '🟢'} {p.charAt(0).toUpperCase() + p.slice(1)}
                    </div>
                  ))}
                </div>
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Due Date</label>
                <input
                  type="date"
                  className="form-input"
                  value={dueDate}
                  onChange={e => setDueDate(e.target.value)}
                />
              </div>
            </div>

            {/* Assignee */}
            <div className="form-group" style={{ marginTop: 18 }}>
              <label className="form-label">Assignee</label>
              <input
                className="form-input"
                placeholder="Who is responsible for this task?"
                value={assignee}
                onChange={e => setAssignee(e.target.value)}
              />
            </div>

            {/* Labels */}
            <div className="form-group">
              <label className="form-label">Labels</label>
              <div className="labels-container">
                {LABEL_COLORS.map(lc => (
                  <div
                    key={lc.id}
                    className={`label-option ${labels.includes(lc.id) ? 'selected' : ''}`}
                    style={{ background: lc.bg, color: 'white' }}
                    onClick={() => toggleLabel(lc.id)}
                  >
                    {labels.includes(lc.id) ? '✓ ' : ''}{lc.label}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">
              {editTask ? '💾 Save Changes' : '✅ Add Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}