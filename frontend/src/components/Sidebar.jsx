import { Link, useLocation } from 'react-router-dom'
import { clsx } from 'clsx'
import { 
  Home, 
  DollarSign, 
  FileText, 
  Bell, 
  Settings, 
  BarChart3,
  Users,
  HelpCircle 
} from 'lucide-react'

const menuItems = [
  { icon: Home, label: 'Dashboard', href: '/dashboard' },
  { icon: DollarSign, label: 'Income', href: '/dashboard/income' },
  { icon: BarChart3, label: 'Analytics', href: '/dashboard/analytics' },
  { icon: FileText, label: 'Reports', href: '/dashboard/reports' },
  { icon: Bell, label: 'Alerts', href: '/dashboard/alerts' },
  { icon: Settings, label: 'Settings', href: '/dashboard/settings' },
]

export default function Sidebar({ isOpen = true }) {
  const location = useLocation()

  return (
    <div className={clsx(
      'bg-gray-800 border-r border-gray-700 transition-all duration-300',
      isOpen ? 'w-64' : 'w-20'
    )}>
      <div className="p-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold">C</span>
          </div>
          {isOpen && (
            <span className="text-xl font-bold gradient-text">Crossmint AI</span>
          )}
        </div>
      </div>

      <nav className="px-4 pb-6">
        <ul className="space-y-2">
          {menuItems.map((item, index) => (
            <li key={index}>
              <Link
                to={item.href}
                className={clsx(
                  'flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors',
                  location.pathname === item.href
                    ? 'bg-purple-600/20 text-purple-400 border-l-2 border-purple-400'
                    : 'text-gray-400 hover:text-white hover:bg-gray-700'
                )}
              >
                <item.icon className="h-5 w-5 flex-shrink-0" />
                {isOpen && (
                  <span className="font-medium">{item.label}</span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-700">
        <div className="flex items-center space-x-3 px-4 py-3">
          <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
            <Users className="h-4 w-4 text-gray-300" />
          </div>
          {isOpen && (
            <div className="flex-1">
              <p className="text-sm font-medium text-white">User Account</p>
              <p className="text-xs text-gray-400">Free Plan</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
