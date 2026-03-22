import React from 'react'

export default function Toast({ toasts }) {
  if (!toasts.length) return null
  const icons = { success: '✅', error: '❌', default: 'ℹ️' }
  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast ${t.type}`}>
          <span>{icons[t.type] || icons.default}</span>
          {t.msg}
        </div>
      ))}
    </div>
  )
}