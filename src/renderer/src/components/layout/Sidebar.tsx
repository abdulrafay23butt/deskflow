import { Icon, type IconName } from '../ui/Icon'

export type PageId = 'dashboard' | 'tasks' | 'about'

const NAV_ITEMS: { id: PageId; label: string; icon: IconName }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
  { id: 'tasks', label: 'Tasks', icon: 'tasks' },
  { id: 'about', label: 'About', icon: 'info' }
]

interface SidebarProps {
  current: PageId
  onNavigate: (page: PageId) => void
}

export function Sidebar({ current, onNavigate }: SidebarProps): React.JSX.Element {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-mark">D</span>
        <span className="brand-name">Deskflow</span>
      </div>
      <nav className="nav">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${current === item.id ? 'nav-item--active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            <Icon name={item.icon} />
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  )
}
