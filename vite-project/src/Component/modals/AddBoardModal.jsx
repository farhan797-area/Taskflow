import React, { useState } from 'react'
import { useBoardContext, BOARD_COLORS } from '../../Context/BoardContext'

export default function AddBoardModal({ onClose, editBoard }) {
  const { addBoard, updateBoard } = useBoardContext()
  const [title, setTitle]       = useState(editBoard?.title || '')
  const [description, setDesc]  = useState(editBoard?.description || '')
  const [colorId, setColorId]   = useState(editBoard?.colorId || 'blue')
  const [errors, setErrors]     = useState({})

  const validate = () => {
    const e = {}
    if (!title.trim()) e.title = 'Board name is required'
    if (title.trim().length > 50) e.title = 'Max 50 characters'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const e2 = validate()
    if (Object.keys(e2).length) { setErrors(e2); return }
    if (editBoard) {
      updateBoard({ id: editBoard.id, title: title.trim(), description: description.trim(), colorId })
    } else {
      addBoard({ title: title.trim(), description: description.trim(), colorId })
    }
    onClose(true)
  }

  const selectedColor = BOARD_COLORS.find(c => c.id === colorId)

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">{editBoard ? '✏️ Edit Board' : '➕ Create New Board'}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        {/* Color Preview */}
        <div className={`${selectedColor?.class}`} style={{ height: 80, display: 'flex', alignItems: 'center', paddingLeft: 24 }}>
          <span style={{ color: 'white', fontWeight: 700, fontSize: 18 }}>{title || 'Board Preview'}</span>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label">Board Name *</label>
              <input
                className={`form-input ${errors.title ? 'error' : ''}`}
                placeholder="e.g. Website Redesign, Q3 Sprint..."
                value={title}
                onChange={e => { setTitle(e.target.value); setErrors({}) }}
                autoFocus
                maxLength={50}
              />
              {errors.title && <p className="form-error">{errors.title}</p>}
              <p style={{ fontSize: 11, color: '#97a0af', marginTop: 4 }}>{title.length}/50 characters</p>
            </div>

            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea
                className="form-textarea"
                placeholder="What is this board about?"
                value={description}
                onChange={e => setDesc(e.target.value)}
                rows={3}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Board Color</label>
              <div className="color-picker">
                {BOARD_COLORS.map(c => (
                  <div
                    key={c.id}
                    className={`color-swatch ${c.class} ${colorId === c.id ? 'selected' : ''}`}
                    onClick={() => setColorId(c.id)}
                    title={c.id}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">
              {editBoard ? '💾 Save Changes' : '🚀 Create Board'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}