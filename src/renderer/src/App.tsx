import { useState } from 'react'
import { Sidebar, type PageId } from './components/layout/Sidebar'
import { AboutPage } from './pages/AboutPage'
import { DashboardPage } from './pages/DashboardPage'
import { TasksPage } from './pages/TasksPage'

// Simple state-based navigation. Desktop apps don't have URLs in an address bar,
// so this is enough here. (For bigger apps you could add react-router with a HashRouter.)
function App(): React.JSX.Element {
  const [page, setPage] = useState<PageId>('dashboard')

  return (
    <div className="app">
      <Sidebar current={page} onNavigate={setPage} />
      <main className="content">
        {page === 'dashboard' && <DashboardPage onViewTasks={() => setPage('tasks')} />}
        {page === 'tasks' && <TasksPage />}
        {page === 'about' && <AboutPage />}
      </main>
    </div>
  )
}

export default App
