import { useMemo, useReducer } from 'react'
import { AppContext } from '../state/appContext'

const initialState = {
  activeView: 'dashboard',
  notificationsOpen: false,
  selectedFieldId: 'FIELD-104',
  user: null,
  toasts: [],
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_VIEW':
      return { ...state, activeView: action.payload }
    case 'TOGGLE_NOTIFICATIONS':
      return { ...state, notificationsOpen: !state.notificationsOpen }
    case 'SELECT_FIELD':
      return { ...state, selectedFieldId: action.payload }
    case 'SIGN_IN':
      return { ...state, user: action.payload }
    case 'UPDATE_PROFILE':
      return { ...state, user: { ...state.user, ...action.payload } }
    case 'SIGN_OUT':
      return { ...initialState }
    case 'ADD_TOAST':
      return { ...state, toasts: [...state.toasts, action.payload].slice(-3) }
    case 'DISMISS_TOAST':
      return { ...state, toasts: state.toasts.filter((toast) => toast.id !== action.payload) }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)
  const value = useMemo(() => ({ state, dispatch }), [state])
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

