import './index.css'
import Dashboard from './components/Dashboard'
import { usePitchDashboard } from './hooks/usePitchDashboard'

function App() {
  const dashboard = usePitchDashboard()

  return <Dashboard dashboard={dashboard} />
}

export default App
