import { memo } from 'react'
import PropTypes from 'prop-types'
import Card from './Card'

function ActivityList({ dispatch, filter, items }) {
  return (
    <Card
      action={
        <select
          className="px-3 py-2 rounded-full bg-white border border-gray-200 text-sm dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100"
          value={filter}
          onChange={(event) => dispatch({ type: 'setFilter', filter: event.target.value })}
        >
          <option value="all">Todo</option>
          <option value="strike">Strikes</option>
          <option value="ball">Bolas</option>
          <option value="reset">Resets</option>
        </select>
      }
      eyebrow="Actividad"
      title="Lista dinámica"
    >
      <div className="space-y-3">
        {items.length === 0 ? (
          <p className="text-sm text-slate-600 dark:text-slate-300">No hay eventos para este filtro.</p>
        ) : (
          items.map((item) => (
            <article className="flex items-center justify-between p-3 rounded-lg bg-white/70 shadow-sm dark:bg-slate-800/80" key={item.id}>
              <div>
                <strong className="block text-sm text-slate-900 dark:text-slate-100">{item.label}</strong>
                <p className="text-xs text-slate-500 dark:text-slate-400">{item.time ?? 'En juego'}</p>
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400">{item.type}</span>
            </article>
          ))
        )}
      </div>
    </Card>
  )
}

export default memo(ActivityList)

ActivityList.propTypes = {
  dispatch: PropTypes.func.isRequired,
  filter: PropTypes.string.isRequired,
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      label: PropTypes.string.isRequired,
      time: PropTypes.string,
      type: PropTypes.string.isRequired,
      userId: PropTypes.string.isRequired,
    }),
  ).isRequired,
}
