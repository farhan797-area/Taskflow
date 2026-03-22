import React, { useState } from 'react'
import { BoardProvider, useBoardContext } from './Context/BoardContext'
import Dashboard from './Component/Dashboard/Dashboard'
import Board from './Component/Board/Board'
import Toast from './Component/common/Toast'
import { useToast } from './Hooks/usetoast'

function AppContent() {
  const { state, BOARD_COLORS } = useBoardContext()
  const [activeBoardId, setActiveBoardId] = useState(null)
  const { toasts, show: showToast } = useToast()

  const activeBoard = state.boards.find(b => b.id === activeBoardId)
  const colorObj = activeBoard ? (BOARD_COLORS.find(c => c.id === activeBoard.colorId) || BOARD_COLORS[0]) : null

  const navbarStyle = colorObj
    ? { background: `linear-gradient(135deg, ${colorObj.hex}cc, ${colorObj.hex})` }
    : {}

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Navbar */}
      <nav className="navbar" style={navbarStyle}>
        <div
          className="navbar-brand"
          onClick={() => setActiveBoardId(null)}
        >
          <div className="logo-icon">📌</div>
          <span>TaskFlow</span>
        </div>

        {activeBoard && (
          <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14 }}>
            › {activeBoard.title}
          </span>
        )}

        <div className="navbar-right">
          {activeBoardId ? (
            <button className="nav-btn" onClick={() => setActiveBoardId(null)}>
              ← All Boards
            </button>
          ) : (
            <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: 13 }}>
              {state.boards.length} boards
            </span>
          )}
        </div>
      </nav>

      {/* Main Content */}
      {activeBoardId && activeBoard ? (
        <Board
          board={activeBoard}
          onBack={() => setActiveBoardId(null)}
          onShowToast={showToast}
        />
      ) : (
        <Dashboard
          onOpenBoard={(id) => setActiveBoardId(id)}
          onShowToast={showToast}
        />
      )}

      {/* Toasts */}
      <Toast toasts={toasts} />
    </div>
  )
}

export default function App() {
  return (
    <BoardProvider>
      <AppContent />
    </BoardProvider>
  )
}