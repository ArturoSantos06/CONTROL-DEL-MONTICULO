import { memo } from 'react'
import PropTypes from 'prop-types'
import Card from './Card'

function Sidebar({ activeUserId, dispatch, users }) {
  return (
    <aside className="sticky top-6">
      <Card eyebrow="Roster" title="Pitchers">
        <div className="space-y-2">
          {users.map((user) => (
            <button
              key={user.id}
              className={`w-full text-left rounded-lg px-3 py-2 transition-colors duration-150 flex flex-col ${user.id === activeUserId ? 'bg-amber-100 ring-1 ring-amber-200 dark:bg-amber-300/20 dark:ring-amber-300/40' : 'hover:bg-amber-50 dark:hover:bg-slate-800/70'}`}
              onClick={() => dispatch({ type: 'selectUser', userId: user.id })}
              type="button"
            >
              <div className="text-sm font-medium text-slate-800 dark:text-slate-100">{user.name}</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">{user.team}</div>
            </button>
          ))}
        </div>
      </Card>
    </aside>
  )
}

export default memo(Sidebar)

Sidebar.propTypes = {
  activeUserId: PropTypes.string.isRequired,
  dispatch: PropTypes.func.isRequired,
  users: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      team: PropTypes.string.isRequired,
    }),
  ).isRequired,
}
