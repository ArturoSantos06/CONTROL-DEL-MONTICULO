import { memo } from 'react'
import PropTypes from 'prop-types'

function Card({ children, className = '', eyebrow, title, action }) {
  return (
    <section className={`rounded-2xl bg-white/60 dark:bg-slate-900/70 shadow-lg p-6 ${className}`.trim()}>
      {(eyebrow || title || action) && (
        <header className="flex items-start justify-between gap-4 mb-4">
          <div>
            {eyebrow && <p className="text-xs uppercase text-slate-600 dark:text-slate-400 tracking-widest mb-1">{eyebrow}</p>}
            {title && <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">{title}</h2>}
          </div>
          {action}
        </header>
      )}

      {children}
    </section>
  )
}

export default memo(Card)

Card.propTypes = {
  action: PropTypes.node,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  eyebrow: PropTypes.string,
  title: PropTypes.string,
}
