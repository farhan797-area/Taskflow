import React, { createContext, useContext, useReducer, useCallback } from 'react'

const BoardContext = createContext()

const BOARD_COLORS = [
  { id: 'blue',   class: 'board-bg-blue',   hex: '#0052cc' },
  { id: 'purple', class: 'board-bg-purple', hex: '#6554c0' },
  { id: 'green',  class: 'board-bg-green',  hex: '#006644' },
  { id: 'red',    class: 'board-bg-red',    hex: '#bf2600' },
  { id: 'orange', class: 'board-bg-orange', hex: '#ff8b00' },
  { id: 'teal',   class: 'board-bg-teal',   hex: '#008da6' },
]

const LABEL_COLORS = [
  { id: 'frontend',  label: 'Frontend',  bg: '#0052cc', text: 'white' },
  { id: 'backend',   label: 'Backend',   bg: '#6554c0', text: 'white' },
  { id: 'bug',       label: 'Bug',       bg: '#ff5630', text: 'white' },
  { id: 'feature',   label: 'Feature',   bg: '#36b37e', text: 'white' },
  { id: 'design',    label: 'Design',    bg: '#ff8b00', text: 'white' },
  { id: 'testing',   label: 'Testing',   bg: '#00b8d9', text: 'white' },
  { id: 'docs',      label: 'Docs',      bg: '#97a0af', text: 'white' },
  { id: 'urgent',    label: 'Urgent',    bg: '#de350b', text: 'white' },
]

const initialState = {
  boards: [
    {
      id: 'board-1',
      title: 'Website Redesign',
      description: 'Complete overhaul of the company website with new branding',
      colorId: 'blue',
      createdAt: new Date().toISOString(),
      columns: [
        {
          id: 'col-1',
          title: 'Backlog',
          tasks: [
            {
              id: 'task-1',
              title: 'Research competitor websites',
              description: 'Analyze top 10 competitor websites for design inspiration and feature comparison',
              priority: 'medium',
              dueDate: '2026-04-15',
              labels: ['frontend', 'design'],
              assignee: 'Alice',
              createdAt: new Date().toISOString(),
            },
            {
              id: 'task-2',
              title: 'Define color palette & typography',
              description: 'Work with designer to establish brand guidelines',
              priority: 'low',
              dueDate: '2026-04-20',
              labels: ['design'],
              assignee: 'Bob',
              createdAt: new Date().toISOString(),
            },
          ],
        },
        {
          id: 'col-2',
          title: 'In Progress',
          tasks: [
            {
              id: 'task-3',
              title: 'Build new homepage layout',
              description: 'Implement responsive homepage with hero section, features, testimonials',
              priority: 'high',
              dueDate: '2026-03-28',
              labels: ['frontend', 'feature'],
              assignee: 'Carol',
              createdAt: new Date().toISOString(),
            },
          ],
        },
        {
          id: 'col-3',
          title: 'Review',
          tasks: [
            {
              id: 'task-4',
              title: 'Fix navigation menu on mobile',
              description: 'Hamburger menu not closing after selecting an item on iOS Safari',
              priority: 'high',
              dueDate: '2026-03-22',
              labels: ['bug', 'frontend'],
              assignee: 'David',
              createdAt: new Date().toISOString(),
            },
          ],
        },
        {
          id: 'col-4',
          title: 'Done',
          tasks: [
            {
              id: 'task-5',
              title: 'Setup project repository',
              description: 'Initialize git repo, setup CI/CD pipeline, configure linting',
              priority: 'low',
              dueDate: '2026-03-10',
              labels: ['backend', 'docs'],
              assignee: 'Eve',
              createdAt: new Date().toISOString(),
            },
          ],
        },
      ],
    },
    {
      id: 'board-2',
      title: 'Mobile App v2',
      description: 'React Native app feature upgrades for Q2 launch',
      colorId: 'purple',
      createdAt: new Date().toISOString(),
      columns: [
        { id: 'col-5', title: 'To Do',       tasks: [] },
        { id: 'col-6', title: 'In Progress', tasks: [] },
        { id: 'col-7', title: 'Done',        tasks: [] },
      ],
    },
  ],
}

function genId() {
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

function reducer(state, action) {
  switch (action.type) {
    // ─── BOARDS ───
    case 'ADD_BOARD':
      return { ...state, boards: [...state.boards, { ...action.payload, id: genId(), createdAt: new Date().toISOString(), columns: [] }] }
    case 'UPDATE_BOARD':
      return { ...state, boards: state.boards.map(b => b.id === action.payload.id ? { ...b, ...action.payload } : b) }
    case 'DELETE_BOARD':
      return { ...state, boards: state.boards.filter(b => b.id !== action.payload) }

    // ─── COLUMNS ───
    case 'ADD_COLUMN':
      return { ...state, boards: state.boards.map(b => b.id === action.payload.boardId
        ? { ...b, columns: [...b.columns, { id: genId(), title: action.payload.title, tasks: [] }] }
        : b) }
    case 'UPDATE_COLUMN':
      return { ...state, boards: state.boards.map(b => b.id === action.payload.boardId
        ? { ...b, columns: b.columns.map(c => c.id === action.payload.columnId ? { ...c, title: action.payload.title } : c) }
        : b) }
    case 'DELETE_COLUMN':
      return { ...state, boards: state.boards.map(b => b.id === action.payload.boardId
        ? { ...b, columns: b.columns.filter(c => c.id !== action.payload.columnId) }
        : b) }

    // ─── TASKS ───
    case 'ADD_TASK':
      return { ...state, boards: state.boards.map(b => b.id === action.payload.boardId
        ? { ...b, columns: b.columns.map(c => c.id === action.payload.columnId
          ? { ...c, tasks: [...c.tasks, { ...action.payload.task, id: genId(), createdAt: new Date().toISOString() }] }
          : c) }
        : b) }
    case 'UPDATE_TASK':
      return { ...state, boards: state.boards.map(b => b.id === action.payload.boardId
        ? { ...b, columns: b.columns.map(c => c.id === action.payload.columnId
          ? { ...c, tasks: c.tasks.map(t => t.id === action.payload.taskId ? { ...t, ...action.payload.task } : t) }
          : c) }
        : b) }
    case 'DELETE_TASK':
      return { ...state, boards: state.boards.map(b => b.id === action.payload.boardId
        ? { ...b, columns: b.columns.map(c => c.id === action.payload.columnId
          ? { ...c, tasks: c.tasks.filter(t => t.id !== action.payload.taskId) }
          : c) }
        : b) }
    case 'MOVE_TASK': {
      const { boardId, fromColumnId, toColumnId, taskId, toIndex } = action.payload
      return { ...state, boards: state.boards.map(b => {
        if (b.id !== boardId) return b
        let task = null
        const cols = b.columns.map(c => {
          if (c.id === fromColumnId) {
            task = c.tasks.find(t => t.id === taskId)
            return { ...c, tasks: c.tasks.filter(t => t.id !== taskId) }
          }
          return c
        })
        return { ...b, columns: cols.map(c => {
          if (c.id === toColumnId && task) {
            const newTasks = [...c.tasks]
            const idx = toIndex !== undefined ? toIndex : newTasks.length
            newTasks.splice(idx, 0, task)
            return { ...c, tasks: newTasks }
          }
          return c
        })}
      })}
    }
    default: return state
  }
}

export function BoardProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  const addBoard    = useCallback((payload) => dispatch({ type: 'ADD_BOARD', payload }), [])
  const updateBoard = useCallback((payload) => dispatch({ type: 'UPDATE_BOARD', payload }), [])
  const deleteBoard = useCallback((id)      => dispatch({ type: 'DELETE_BOARD', payload: id }), [])

  const addColumn    = useCallback((boardId, title) => dispatch({ type: 'ADD_COLUMN', payload: { boardId, title } }), [])
  const updateColumn = useCallback((boardId, columnId, title) => dispatch({ type: 'UPDATE_COLUMN', payload: { boardId, columnId, title } }), [])
  const deleteColumn = useCallback((boardId, columnId) => dispatch({ type: 'DELETE_COLUMN', payload: { boardId, columnId } }), [])

  const addTask    = useCallback((boardId, columnId, task) => dispatch({ type: 'ADD_TASK', payload: { boardId, columnId, task } }), [])
  const updateTask = useCallback((boardId, columnId, taskId, task) => dispatch({ type: 'UPDATE_TASK', payload: { boardId, columnId, taskId, task } }), [])
  const deleteTask = useCallback((boardId, columnId, taskId) => dispatch({ type: 'DELETE_TASK', payload: { boardId, columnId, taskId } }), [])
  const moveTask   = useCallback((boardId, fromColumnId, toColumnId, taskId, toIndex) => dispatch({ type: 'MOVE_TASK', payload: { boardId, fromColumnId, toColumnId, taskId, toIndex } }), [])

  return (
    <BoardContext.Provider value={{ state, addBoard, updateBoard, deleteBoard, addColumn, updateColumn, deleteColumn, addTask, updateTask, deleteTask, moveTask, BOARD_COLORS, LABEL_COLORS }}>
      {children}
    </BoardContext.Provider>
  )
}

export const useBoardContext = () => useContext(BoardContext)
export { BOARD_COLORS, LABEL_COLORS }