import React, { useState } from 'react'
import { useBoardContext } from '../../Context/BoardContext'

const LABEL_MAP = {
  frontend: { label: 'Frontend', bg: '#0052cc' },
  backend:  { label: 'Backend',  bg: '#6554c0' },
  bug:      { label: 'Bug',      bg: '#ff5630' },
  feature:  { label: 'Feature',  bg: '#36b37e' },
  design:   { label: 'Design',   bg: '#ff8b00' },
  testing:  { label: 'Testing',  bg: '#00b8d9' },
  docs:     { label: 'Docs',     bg: '#97a0af' },
  urgent:   { label: 'Urgent',   bg: '#de350b' },
}

function getDueStatus(dueDate) {
  if (!dueDate) return ''
  const today = new Date(); today.setHours(0,0,0,0)
  const due = new Date(dueDate + 'T00:00:00')
  const diff = (due - today) / (1000 * 60 * 60 * 24)
  if (diff < 0)  return 'overdue'
  if (diff <= 3) return 'soon'
  return ''
}

function formatDate(dateStr) {
  if (!dateStr) return null
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export default function TaskCard({ task, boardId, columnId, onOpenDetail, onEdit }) {
  const { deleteTask } = useBoardContext()
  const [isDragging, setIsDragging] = useState(false)
  const dueStatus = getDueStatus(task.dueDate)

  const handleDragStart = (e) => {
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/plain', JSON.stringify({ taskId: task.id, fromColumnId: columnId, boardId }))
    setIsDragging(true)
    setTimeout(() => setIsDragging(false), 0)
  }

  const handleDelete = (e) => {
    e.stopPropagation()
    if (window.confirm(`Delete "${task.title}"?`)) {
      deleteTask(boardId, columnId, task.id)
    }
  }

  const handleEdit = (e) => {
    e.stopPropagation()
    onEdit(task)
  }

  return (
    <div
      className={`task-card priority-${task.priority} ${isDragging ? 'dragging' : ''}`}
      draggable
      onDragStart={handleDragStart}
      onClick={() => onOpenDetail(task)}
    >
      {/* Action buttons */}
      <div className="task-card-actions">
        <button className="task-action-btn" onClick={handleEdit} title="Edit">✏️</button>
        <button className="task-action-btn delete" onClick={handleDelete} title="Delete">🗑️</button>
      </div>

      {/* Labels */}
      {task.labels?.length > 0 && (
        <div className="task-labels">
          {task.labels.slice(0, 3).map(l => {
            const lc = LABEL_MAP[l]
            if (!lc) return null
            return <span key={l} className="task-label" style={{ background: lc.bg }}>{lc.label}</span>
          })}
          {task.labels.length > 3 && (
            <span className="task-label" style={{ background: '#97a0af' }}>+{task.labels.length - 3}</span>
          )}
        </div>
      )}

      {/* Title */}
      <div className="task-title">{task.title}</div>

      {/* Description preview */}
      {task.description && <div className="task-desc">{task.description}</div>}

      {/* Footer */}
      <div className="task-footer">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {task.dueDate && (
            <div className={`task-due ${dueStatus}`}>
              📅 {formatDate(task.dueDate)}
              {dueStatus === 'overdue' && ' ⚠️'}
              {dueStatus === 'soon' && ' ⏰'}
            </div>
          )}
          {task.assignee && (
            <div style={{ fontSize: 11, color: '#97a0af', display: 'flex', alignItems: 'center', gap: 4 }}>
              👤 {task.assignee}
            </div>
          )}
        </div>
        <span className={`priority-badge ${task.priority}`}>{task.priority}</span>
      </div>
    </div>
  )
}