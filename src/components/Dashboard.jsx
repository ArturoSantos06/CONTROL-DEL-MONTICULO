import { memo } from 'react'
import PropTypes from 'prop-types'
import ActivityList from './ActivityList'
import Header from './Header'
import Sidebar from './Sidebar'
import StatsPanel from './StatsPanel'
import UserPanel from './UserPanel'

function Dashboard({ dashboard }) {
  const { activeUser, counts, dispatch, filter, summary, theme, users, visibleActivities } = dashboard

  return (
    <div
      className={`min-h-screen w-full transition-colors ${theme === 'dark' ? 'bg-[radial-gradient(circle_at_top,_rgba(251,191,36,0.10),_transparent_30%),linear-gradient(180deg,_#0f172a_0%,_#020617_100%)] text-slate-100' : 'bg-[radial-gradient(circle_at_top,_rgba(251,191,36,0.12),_transparent_34%),linear-gradient(180deg,_#f8fafc_0%,_#eef2ff_100%)] text-slate-900'}`}
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-[280px_1fr] gap-6 p-6">
        <Sidebar activeUserId={activeUser.id} dispatch={dispatch} users={users} />

        <main className="space-y-4">
          <Header activeUser={activeUser} dispatch={dispatch} theme={theme} />

          <section className="grid grid-cols-[1.1fr_0.9fr] gap-6 items-start">
            <div className="space-y-4">
              <UserPanel activeUser={activeUser} counts={counts} dispatch={dispatch} />
              <StatsPanel counts={counts} summary={summary} />
            </div>

            <ActivityList dispatch={dispatch} filter={filter} items={visibleActivities} />
          </section>
        </main>
      </div>
    </div>
  )
}

export default memo(Dashboard)

Dashboard.propTypes = {
  dashboard: PropTypes.shape({
    activeUser: PropTypes.shape({
      id: PropTypes.string.isRequired,
    }).isRequired,
    counts: PropTypes.shape({
      balls: PropTypes.number.isRequired,
      pitches: PropTypes.number.isRequired,
      strikes: PropTypes.number.isRequired,
    }).isRequired,
    dispatch: PropTypes.func.isRequired,
    filter: PropTypes.string.isRequired,
    summary: PropTypes.shape({
      strikeRate: PropTypes.number.isRequired,
    }).isRequired,
    theme: PropTypes.string.isRequired,
    users: PropTypes.arrayOf(PropTypes.object).isRequired,
    visibleActivities: PropTypes.arrayOf(PropTypes.object).isRequired,
  }).isRequired,
}
