import { memo } from 'react'
import PropTypes from 'prop-types'
import Card from './Card'

function StatsPanel({ counts, summary }) {
  return (
    <Card eyebrow="Marcador" title="Conteo del pitcher">
      <div className="flex items-center justify-between gap-6" aria-label="Marcador de pitcheo">
        <div className="text-center">
          <span className="text-sm text-gray-500 dark:text-slate-400">Strikes</span>
          <div className="text-2xl font-bold text-slate-800 dark:text-slate-100">{counts.strikes}</div>
        </div>

        <div className="w-48 h-48 rounded-full flex items-center justify-center bg-gradient-to-br from-amber-200/70 to-rose-200/40 shadow-inner dark:from-amber-300/30 dark:to-slate-700/70">
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-slate-50">{counts.pitches}</div>
            <small className="block text-xs text-slate-500 dark:text-slate-400">tiros</small>
          </div>
        </div>

        <div className="text-center">
          <span className="text-sm text-gray-500 dark:text-slate-400">Bolas</span>
          <div className="text-2xl font-bold text-slate-800 dark:text-slate-100">{counts.balls}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4">
        <div className="p-3 rounded-lg bg-white/80 text-center shadow-sm dark:bg-slate-800/80 mx-auto md:col-start-2">
          <span className="text-sm text-slate-500 dark:text-slate-400">Efectividad</span>
          <div className="font-semibold">{summary.strikeRate}%</div>
        </div>
      </div>
    </Card>
  )
}

export default memo(StatsPanel)

StatsPanel.propTypes = {
  counts: PropTypes.shape({
    balls: PropTypes.number.isRequired,
    pitches: PropTypes.number.isRequired,
    strikes: PropTypes.number.isRequired,
  }).isRequired,
  summary: PropTypes.shape({
    strikeRate: PropTypes.number.isRequired,
  }).isRequired,
}
