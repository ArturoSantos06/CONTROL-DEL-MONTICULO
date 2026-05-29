import { memo } from 'react'
import PropTypes from 'prop-types'
import Card from './Card'

function UserPanel({ activeUser, counts, dispatch }) {
  return (
    <Card eyebrow="Usuario activo" title={activeUser.name}>
      <div className="text-sm text-slate-600 dark:text-slate-300 mb-3">
        <div>{activeUser.team}</div>
        <div>{activeUser.role} · {activeUser.hand}</div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-3">
        <button
          className="py-3 px-4 rounded-lg bg-amber-500 text-white hover:bg-amber-600 transition"
          type="button"
          onClick={() => dispatch({ type: 'logPitch', pitchType: 'strike', label: 'Strike cantado' })}
        >
          Strike
        </button>
        <button
          className="py-3 px-4 rounded-lg bg-slate-800 text-white hover:bg-slate-900 transition"
          type="button"
          onClick={() => dispatch({ type: 'logPitch', pitchType: 'ball', label: 'Bola cantada' })}
        >
          Bola
        </button>
        <button
          className="py-3 px-4 rounded-lg bg-white/80 border border-slate-200 hover:bg-white transition dark:bg-slate-800/80 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-700"
          type="button"
          onClick={() => dispatch({ type: 'resetCount' })}
        >
          Reiniciar
        </button>
      </div>

      <p className="text-sm text-slate-600 dark:text-slate-300">Marcador actual: {counts.pitches} lanzamientos, {counts.strikes} strikes y {counts.balls} bolas.</p>
    </Card>
  )
}

export default memo(UserPanel)

UserPanel.propTypes = {
  activeUser: PropTypes.shape({
    hand: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
    team: PropTypes.string.isRequired,
  }).isRequired,
  counts: PropTypes.shape({
    balls: PropTypes.number.isRequired,
    pitches: PropTypes.number.isRequired,
    strikes: PropTypes.number.isRequired,
  }).isRequired,
  dispatch: PropTypes.func.isRequired,
}
