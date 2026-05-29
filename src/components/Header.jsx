import { memo } from 'react'
import PropTypes from 'prop-types'
import Card from './Card'

function Header({ activeUser, dispatch, theme }) {
  return (
    <Card
      action={
        <button
          className="px-4 py-2 rounded-full bg-slate-900 text-white text-sm shadow-sm transition-colors hover:bg-slate-700 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
          onClick={() => dispatch({ type: 'toggleTheme' })}
          type="button"
        >
          {theme === 'light' ? 'Oscuro' : 'Claro'}
        </button>
      }
      className="bg-gradient-to-br from-amber-50/60 to-white/40 dark:from-slate-800/80 dark:to-slate-900/80"
      eyebrow="Hecho por Arturo Santos"
      title="Control del montículo"
    >
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-slate-600 dark:text-slate-300"> Seguimiento en vivo del pitcher activo con métricas.</p>

        <div className="px-3 py-2 rounded-lg bg-white/80 shadow-sm dark:bg-slate-800/80 dark:border dark:border-slate-700">
          <span className="text-xs text-slate-500 dark:text-slate-400">Activo</span>
          <strong className="block text-sm text-slate-900 dark:text-slate-100">{activeUser.name}</strong>
        </div>
      </div>
    </Card>
  )
}

export default memo(Header)

Header.propTypes = {
  activeUser: PropTypes.shape({
    name: PropTypes.string.isRequired,
  }).isRequired,
  dispatch: PropTypes.func.isRequired,
  theme: PropTypes.string.isRequired,
}
