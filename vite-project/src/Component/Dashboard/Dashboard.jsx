import React, { useState } from 'react'
import { useBoardContext } from '../../Context/BoardContext'
import AddBoardModal from '../modals/AddBoardModal'

export default function Dashboard({ onOpenBoard, onShowToast }) {
  const { state, deleteBoard, BOARD_COLORS } = useBoardContext()
  const [showAddBoard, setShowAddBoard] = useState(false)
  const [editBoard, setEditBoard]       = useState(null)
  const [search, setSearch]             = useState('')

  const filteredBoards = state.boards.filter(b =>
    b.title.toLowerCase().includes(search.toLowerCase()) ||
    b.description?.toLowerCase().includes(search.toLowerCase())
  )

  const handleDelete = (e, board) => {
    e.stopPropagation()
    if (window.confirm(`Delete board "${board.title}" and all its data?`)) {
      deleteBoard(board.id)
      onShowToast('Board deleted', 'default')
    }
  }

  const handleEdit = (e, board) => {
    e.stopPropagation()
    setEditBoard(board)
  }

  const getColorClass = (colorId) => {
    return BOARD_COLORS.find(c => c.id === colorId)?.class || 'board-bg-blue'
  }

  const getTotalTasks = (board) =>
    board.columns.reduce((sum, c) => sum + c.tasks.length, 0)

  const getBoardStats = (board) => {
    const tasks = board.columns.flatMap(c => c.tasks)
    const high = tasks.filter(t => t.priority === 'high').length
    const done = board.columns.filter(c => c.title.toLowerCase() === 'done').flatMap(c => c.tasks).length
    return { total: tasks.length, high, done, columns: board.columns.length }
  }

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">📌 My Boards</h1>
          <p className="dashboard-subtitle">{state.boards.length} board{state.boards.length !== 1 ? 's' : ''} · {state.boards.reduce((s, b) => s + getTotalTasks(b), 0)} total tasks</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAddBoard(true)}>
          ➕ New Board
        </button>
      </div>

      {/* Search */}
      <div className="search-bar">
        <span className="search-icon">🔍</span>
        <input
          className="search-input"
          placeholder="Search boards..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Boards Grid */}
      <div className="boards-grid">
        {filteredBoards.map(board => {
          const stats = getBoardStats(board)
          return (
            <div key={board.id} className="board-card" onClick={() => onOpenBoard(board.id)}>
              <div className={`board-card-header ${getColorClass(board.colorId)}`}>
                <div />
                <div className="board-card-actions">
                  <button className="board-action-btn" onClick={e => handleEdit(e, board)} title="Edit">✏️</button>
                  <button className="board-action-btn" onClick={e => handleDelete(e, board)} title="Delete">🗑️</button>
                </div>
              </div>

              <div className="board-card-body">
                <div className="board-card-title">{board.title}</div>
                <div className="board-card-desc">{board.description || 'No description'}</div>

                <div className="board-card-meta">
                  <span className="board-meta-item">📋 {stats.columns} columns</span>
                  <span className="board-meta-item">✅ {stats.total} tasks</span>
                  {stats.high > 0 && <span className="board-meta-item" style={{ color: '#ff5630' }}>🔴 {stats.high} high</span>}
                </div>
              </div>
            </div>
          )
        })}

        {/* Add Board Card */}
        <div className="add-board-card" onClick={() => setShowAddBoard(true)}>
          <div className="add-board-icon">＋</div>
          <span>Create New Board</span>
        </div>
      </div>

      {filteredBoards.length === 0 && search && (
        <div className="empty-state" style={{ marginTop: 40 }}>
          <div className="empty-state-icon">🔍</div>
          <div className="empty-state-text">No boards match "{search}"</div>
        </div>
      )}

      {/* Modals */}
      {showAddBoard && (
        <AddBoardModal
          onClose={(success) => {
            setShowAddBoard(false)
            if (success) onShowToast('Board created! 🎉', 'success')
          }}
        />
      )}
      {editBoard && (
        <AddBoardModal
          editBoard={editBoard}
          onClose={(success) => {
            setEditBoard(null)
            if (success) onShowToast('Board updated! ✅', 'success')
          }}
        />
      )}
    </div>
  )
}