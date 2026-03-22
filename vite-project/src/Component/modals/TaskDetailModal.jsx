import React from 'react'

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

function formatDate(dateStr) {
  if (!dateStr) return null
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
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

export default function TaskDetailModal({ task, columnTitle, onClose, onEdit }) {
  const dueStatus = getDueStatus(task.dueDate)

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal modal-large">
        <div className="modal-header">
          <div>
            <p style={{ fontSize: 11, color: '#97a0af', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 }}>
              📋 {columnTitle}
            </p>
            <h2 className="modal-title" style={{ marginTop: 4 }}>{task.title}</h2>
          </div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          {/* Labels */}
          {task.labels?.length > 0 && (
            <div className="task-detail-section">
              <p className="task-detail-section-title">🏷️ Labels</p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {task.labels.map(l => {
                  const lc = LABEL_MAP[l]
                  if (!lc) return null
                  return (
                    <span key={l} className="task-label" style={{ background: lc.bg }}>
                      {lc.label}
                    </span>
                  )
                })}
              </div>
            </div>
          )}

          {/* Description */}
          <div className="task-detail-section">
            <p className="task-detail-section-title">📝 Description</p>
            <p className="task-detail-content">
              {task.description || <span style={{ color: '#97a0af', fontStyle: 'italic' }}>No description provided.</span>}
            </p>
          </div>

          {/* Meta grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <div className="task-detail-section" style={{ marginBottom: 0 }}>
              <p className="task-detail-section-title">🎯 Priority</p>
              <span className={`priority-badge ${task.priority}`}>
                {task.priority === 'high' ? '🔴' : task.priority === 'medium' ? '🟡' : '🟢'} {task.priority}
              </span>
            </div>

            <div className="task-detail-section" style={{ marginBottom: 0 }}>
              <p className="task-detail-section-title">👤 Assignee</p>
              <p className="task-detail-content">
                {task.assignee || <span style={{ color: '#97a0af', fontStyle: 'italic' }}>Unassigned</span>}
              </p>
            </div>

            <div className="task-detail-section" style={{ marginBottom: 0 }}>
              <p className="task-detail-section-title">📅 Due Date</p>
              <p className={`task-detail-content ${dueStatus === 'overdue' ? 'task-due overdue' : dueStatus === 'soon' ? 'task-due soon' : ''}`}>
                {task.dueDate
                  ? `${formatDate(task.dueDate)} ${dueStatus === 'overdue' ? '⚠️ Overdue' : dueStatus === 'soon' ? '⏰ Due soon' : ''}`
                  : <span style={{ color: '#97a0af', fontStyle: 'italic' }}>No due date</span>}
              </p>
            </div>

            <div className="task-detail-section" style={{ marginBottom: 0 }}>
              <p className="task-detail-section-title">🕐 Created</p>
              <p className="task-detail-content">
                {new Date(task.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </p>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Close</button>
          <button className="btn btn-primary" onClick={onEdit}>✏️ Edit Task</button>
        </div>
      </div>
    </div>
  )
}