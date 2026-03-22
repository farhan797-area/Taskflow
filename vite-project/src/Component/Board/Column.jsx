import React, { useState, useRef } from 'react'
import { useBoardContext } from '../../Context/BoardContext'
import TaskCard from './TaskCard'
import AddTaskModal from '../modals/AddTaskModal'
import TaskDetailModal from '../modals/TaskDetailModal'
import { useClickOutside } from '../../Hooks/usetoast'

export default function Column({ column, boardId, onShowToast }) {
  const { addColumn, updateColumn, deleteColumn, moveTask } = useBoardContext()
  const [showAddTask, setShowAddTask]       = useState(false)
  const [editTask, setEditTask]             = useState(null)
  const [detailTask, setDetailTask]         = useState(null)
  const [isDragOver, setIsDragOver]         = useState(false)
  const [isEditingTitle, setIsEditingTitle] = useState(false)
  const [titleInput, setTitleInput]         = useState(column.title)
  const [showMenu, setShowMenu]             = useState(false)
  const menuRef = useRef()
  useClickOutside(menuRef, () => setShowMenu(false))

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragOver(false)
    try {
      const data = JSON.parse(e.dataTransfer.getData('text/plain'))
      if (data.fromColumnId === column.id) return
      moveTask(boardId, data.fromColumnId, column.id, data.taskId)
      onShowToast('Task moved!', 'success')
    } catch {}
  }

  const handleTitleSave = () => {
    if (titleInput.trim() && titleInput.trim() !== column.title) {
      updateColumn(boardId, column.id, titleInput.trim())
      onShowToast('Column renamed!', 'success')
    } else {
      setTitleInput(column.title)
    }
    setIsEditingTitle(false)
  }

  const handleDelete = () => {
    if (window.confirm(`Delete column "${column.title}" and all its tasks?`)) {
      deleteColumn(boardId, column.id)
      onShowToast('Column deleted', 'default')
    }
    setShowMenu(false)
  }

  const taskCount = column.tasks.length
  const highCount = column.tasks.filter(t => t.priority === 'high').length

  return (
    <>
      <div
        className={`column ${isDragOver ? 'drag-over' : ''}`}
        onDragOver={e => { e.preventDefault(); setIsDragOver(true) }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={handleDrop}
      >
        {/* Column Header */}
        <div className="column-header">
          <div className="column-title-area">
            {isEditingTitle ? (
              <input
                className="column-title-input"
                value={titleInput}
                onChange={e => setTitleInput(e.target.value)}
                onBlur={handleTitleSave}
                onKeyDown={e => { if (e.key === 'Enter') handleTitleSave(); if (e.key === 'Escape') { setTitleInput(column.title); setIsEditingTitle(false) } }}
                autoFocus
              />
            ) : (
              <span className="column-title" onClick={() => setIsEditingTitle(true)} title="Click to rename">
                {column.title}
              </span>
            )}
            <span className="column-count">{taskCount}</span>
            {highCount > 0 && (
              <span style={{ fontSize: 10, color: '#ff5630', fontWeight: 700, background: '#ffebe6', padding: '1px 6px', borderRadius: 8 }}>
                🔴 {highCount}
              </span>
            )}
          </div>

          {/* Column Menu */}
          <div className="dropdown" ref={menuRef}>
            <button className="column-menu-btn" onClick={() => setShowMenu(s => !s)}>⋯</button>
            {showMenu && (
              <div className="dropdown-menu">
                <div className="dropdown-item" onClick={() => { setIsEditingTitle(true); setShowMenu(false) }}>
                  ✏️ Rename
                </div>
                <div className="dropdown-item" onClick={() => { setShowAddTask(true); setShowMenu(false) }}>
                  ➕ Add Task
                </div>
                <div className="dropdown-divider" />
                <div className="dropdown-item danger" onClick={handleDelete}>
                  🗑️ Delete Column
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Tasks */}
        <div className="column-tasks">
          {taskCount === 0 && (
            <div className="empty-state" style={{ padding: '20px 10px' }}>
              <div style={{ fontSize: 28, marginBottom: 6 }}>📭</div>
              <div style={{ fontSize: 12, color: '#97a0af' }}>Drop tasks here</div>
            </div>
          )}
          {column.tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              boardId={boardId}
              columnId={column.id}
              onOpenDetail={(t) => setDetailTask(t)}
              onEdit={(t) => setEditTask(t)}
            />
          ))}
        </div>

        {/* Footer */}
        <div className="column-footer">
          <button className="add-task-btn" onClick={() => setShowAddTask(true)}>
            ＋ Add a task
          </button>
        </div>
      </div>

      {/* Modals */}
      {showAddTask && (
        <AddTaskModal
          boardId={boardId}
          columnId={column.id}
          onClose={(success) => {
            setShowAddTask(false)
            if (success) onShowToast('Task added! 🎉', 'success')
          }}
        />
      )}
      {editTask && (
        <AddTaskModal
          boardId={boardId}
          columnId={column.id}
          editTask={editTask}
          onClose={(success) => {
            setEditTask(null)
            if (success) onShowToast('Task updated! ✅', 'success')
          }}
        />
      )}
      {detailTask && (
        <TaskDetailModal
          task={detailTask}
          columnTitle={column.title}
          onClose={() => setDetailTask(null)}
          onEdit={() => {
            setEditTask(detailTask)
            setDetailTask(null)
          }}
        />
      )}
    </>
  )
}