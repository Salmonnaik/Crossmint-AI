import { Bell, X, Info, AlertTriangle, CheckCircle } from 'lucide-react'
import { useState } from 'react'

export default function AlertsPanel() {
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: 'warning',
      title: 'Tax Deadline Approaching',
      message: 'Your quarterly tax payment is due in 15 days.',
      date: '2024-01-15',
      read: false
    },
    {
      id: 2,
      type: 'info',
      title: 'New Income Added',
      message: 'You received a new payment from Upwork.',
      date: '2024-01-10',
      read: true
    },
    {
      id: 3,
      type: 'success',
      title: 'Tax Savings Goal',
      message: 'You\'ve saved 25% of your income for taxes this month.',
      date: '2024-01-08',
      read: true
    }
  ])

  const markAsRead = (id) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === id ? { ...alert, read: true } : alert
    ))
  }

  const dismissAlert = (id) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id))
  }

  const getAlertIcon = (type) => {
    switch (type) {
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case 'info':
        return <Info className="h-5 w-5 text-blue-500" />
      default:
        return <Bell className="h-5 w-5 text-gray-500" />
    }
  }

  const getAlertBgColor = (type) => {
    switch (type) {
      case 'warning':
        return 'bg-yellow-900/20 border-yellow-700'
      case 'success':
        return 'bg-green-900/20 border-green-700'
      case 'info':
        return 'bg-blue-900/20 border-blue-700'
      default:
        return 'bg-gray-800 border-gray-700'
    }
  }

  const unreadCount = alerts.filter(alert => !alert.read).length

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <Bell className="h-6 w-6 text-purple-500 mr-3" />
          <h3 className="text-lg font-semibold text-white">Notifications</h3>
          {unreadCount > 0 && (
            <span className="ml-2 px-2 py-1 text-xs font-semibold bg-purple-600 text-white rounded-full">
              {unreadCount}
            </span>
          )}
        </div>
        <button className="text-gray-400 hover:text-white text-sm">
          Mark all as read
        </button>
      </div>

      <div className="space-y-3">
        {alerts.length === 0 ? (
          <div className="text-center py-8">
            <Bell className="h-12 w-12 text-gray-500 mx-auto mb-3" />
            <p className="text-gray-400">No notifications</p>
          </div>
        ) : (
          alerts.map((alert) => (
            <div
              key={alert.id}
              className={`p-4 rounded-lg border transition-all ${
                alert.read 
                  ? 'bg-gray-800/50 border-gray-700 opacity-75' 
                  : getAlertBgColor(alert.type)
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start flex-1">
                  <div className="flex-shrink-0 mt-0.5">
                    {getAlertIcon(alert.type)}
                  </div>
                  <div className="ml-3 flex-1">
                    <div className="flex items-center mb-1">
                      <h4 className="text-white text-sm font-medium">
                        {alert.title}
                      </h4>
                      {!alert.read && (
                        <span className="ml-2 w-2 h-2 bg-purple-500 rounded-full"></span>
                      )}
                    </div>
                    <p className="text-gray-300 text-sm">{alert.message}</p>
                    <p className="text-gray-500 text-xs mt-2">
                      {new Date(alert.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2 ml-4">
                  {!alert.read && (
                    <button
                      onClick={() => markAsRead(alert.id)}
                      className="text-gray-400 hover:text-white text-xs"
                    >
                      Mark read
                    </button>
                  )}
                  <button
                    onClick={() => dismissAlert(alert.id)}
                    className="text-gray-400 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
