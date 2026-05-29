import { useEffect, useMemo, useReducer } from 'react'

const users = [
  {
    id: 'carlos-v',
    name: 'Carlos Vega',
    role: 'Abridor',
    hand: 'Derecha',
    team: 'Lobos del Norte',
  },
  {
    id: 'ana-r',
    name: 'Ana Rivera',
    role: 'Relevista',
    hand: 'Izquierda',
    team: 'Toros de Acero',
  },
  {
    id: 'diego-m',
    name: 'Diego Molina',
    role: 'Cerrador',
    hand: 'Derecha',
    team: 'Halcones del Sur',
  },
   {
    id: 'agustin-e',
    name: 'Agustin Escamilla',
    role: 'Relevista',
    hand: 'Derecha',
    team: 'Piratas de Campeche',
  },
  {
    id: 'Leonardo-C',
    name: 'Leonardo Castillo',
    role: 'Relevista',
    hand: 'Izquierda',
    team: 'Leones de Yucatán',
  },
]

const initialState = {
  users,
  activeUserId: 'carlos-v',
  theme: 'light',
  filter: 'all',
  counts: {
    pitches: 0,
    strikes: 0,
    balls: 0,
  },
  activities: [],
}

function createActivity(userId, type, label) {
  return {
    id: Date.now() + Math.random(),
    userId,
    type,
    label,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'selectUser':
      return { ...state, activeUserId: action.userId }
    case 'toggleTheme':
      return { ...state, theme: state.theme === 'light' ? 'dark' : 'light' }
    case 'setFilter':
      return { ...state, filter: action.filter }
    case 'logPitch': {
      const nextCounts = {
        pitches: state.counts.pitches + 1,
        strikes: state.counts.strikes + (action.pitchType === 'strike' ? 1 : 0),
        balls: state.counts.balls + (action.pitchType === 'ball' ? 1 : 0),
      }

      return {
        ...state,
        counts: nextCounts,
        activities: [
          createActivity(state.activeUserId, action.pitchType, action.label),
          ...state.activities,
        ],
      }
    }
    case 'resetCount':
      return {
        ...state,
        counts: { pitches: 0, strikes: 0, balls: 0 },
        activities: [
          createActivity(state.activeUserId, 'reset', 'Reinicio la cuenta del pitcher'),
          ...state.activities,
        ],
      }
    default:
      return state
  }
}

export function usePitchDashboard() {
  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = state.theme
    root.classList.toggle('dark', state.theme === 'dark')

    return () => {
      delete root.dataset.theme
      root.classList.remove('dark')
    }
  }, [state.theme])

  const activeUser = useMemo(
    () => state.users.find((user) => user.id === state.activeUserId) ?? state.users[0],
    [state.activeUserId, state.users],
  )

  const visibleActivities = useMemo(() => {
    return state.activities.filter((activity) => {
      const byUser = activity.userId === state.activeUserId
      const byType = state.filter === 'all' || activity.type === state.filter

      return byUser && byType
    })
  }, [state.activities, state.activeUserId, state.filter])

  const summary = useMemo(() => {
    const { pitches, strikes } = state.counts
    const strikeRate = pitches === 0 ? 0 : Math.round((strikes / pitches) * 100)

    return { strikeRate }
  }, [state.counts])

  return {
    activeUser,
    counts: state.counts,
    dispatch,
    filter: state.filter,
    summary,
    theme: state.theme,
    users: state.users,
    visibleActivities,
  }
}
