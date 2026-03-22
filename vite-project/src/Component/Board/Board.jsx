import React, { useState } from 'react'
import { useBoardContext } from '../../Context/BoardContext'
import Column from './Column'

export default function Board({ board, onBack, onShowToast }) {
  const { BOARD_COLORS, addColumn } = useBoardContext()
  const [showAddCol, setShowAddCol] = useState(false)
  const [newColTitle, setNewColTitle] = useState('')
  const [colError, setColError] = useState('')

  const colorObj = BOARD_COLORS.find(c => c.id === board.colorId) || BOARD_COLORS[0]

  const totalTasks = board.columns.reduce((sum, c) => sum + c.tasks.length, 0)
  const doneCols   = board.columns.filter(c => c.title.toLowerCase() === 'done')
  const doneCount  = doneCols.reduce((s, c) => s + c.tasks.length, 0)

  const handleAddColumn = (e) => {
    e.preventDefault()
    if (!newColTitle.trim()) { setColError('Column name required'); return }
    addColumn(board.id, newColTitle.trim())
    setNewColTitle('')
    setShowAddCol(false)
    onShowToast('Column added!', 'success')
  }

  return (
    <div className={`board-view ${colorObj.class}`}>
      {/* Top Bar */}
      <div className="board-topbar">
        <button className="back-btn" onClick={onBack}>
          ← Back
        </button>
        <span className="board-topbar-title">{board.title}</span>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: 13 }}>
            📋 {totalTasks} tasks
          </span>
          {totalTasks > 0 && (
            <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: 13 }}>
              • ✅ {doneCount} done
            </span>
          )}
        </div>
        <div className="board-topbar-spacer" />
        <button className="board-topbar-btn" onClick={() => setShowAddCol(true)}>
          ➕ Add Column
        </button>
      </div>

      {/* Columns */}
      <div className="board-columns-area">
        {board.columns.map(col => (
          <Column
            key={col.id}
            column={col}
            boardId={board.id}
            onShowToast={onShowToast}
          />
        ))}

        {/* Add Column */}
        {showAddCol ? (
          <form className="add-column-form" onSubmit={handleAddColumn}>
            <input
              className="form-input"
              placeholder="Column name (e.g. In Progress)"
              value={newColTitle}
              onChange={e => { setNewColTitle(e.target.value); setColError('') }}
              autoFocus
              style={{ marginBottom: 8 }}
            />
            {colError && <p className="form-error" style={{ marginBottom: 8 }}>{colError}</p>}
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="submit" className="btn btn-primary btn-sm" style={{ flex: 1 }}>Add</button>
              <button type="button" className="btn btn-secondary btn-sm"
                onClick={() => { setShowAddCol(false); setNewColTitle(''); setColError('') }}>
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <button className="add-column-btn" onClick={() => setShowAddCol(true)}>
            ＋ Add another column
          </button>
        )}
      </div>
    </div>
  )
}