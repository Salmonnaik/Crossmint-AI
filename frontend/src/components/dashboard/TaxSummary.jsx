import { Calculator, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react'

export default function TaxSummary({ taxData }) {
  const { income, tax, effectiveRate, country, alerts } = taxData || {}

  const getAlertIcon = (type) => {
    switch (type) {
      case 'warning':
        return <AlertCircle className="h-5 w-5 text-yellow-500" />
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case 'info':
        return <AlertCircle className="h-5 w-5 text-blue-500" />
      default:
        return <AlertCircle className="h-5 w-5 text-gray-500" />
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

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex items-center mb-6">
          <Calculator className="h-6 w-6 text-purple-500 mr-3" />
          <h3 className="text-lg font-semibold text-white">Tax Estimation</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p className="text-gray-400 text-sm mb-2">Total Income</p>
            <p className="text-2xl font-bold text-white">
              ${income?.toLocaleString() || '0'}
            </p>
          </div>
          
          <div>
            <p className="text-gray-400 text-sm mb-2">Estimated Tax</p>
            <p className="text-2xl font-bold text-red-400">
              ${tax?.toLocaleString() || '0'}
            </p>
          </div>
          
          <div>
            <p className="text-gray-400 text-sm mb-2">Effective Rate</p>
            <p className="text-2xl font-bold text-yellow-400">
              {effectiveRate?.toFixed(1) || '0'}%
            </p>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Tax Country</p>
              <p className="text-lg font-semibold text-white">{country || 'US'}</p>
            </div>
            <div className="text-right">
              <p className="text-gray-400 text-sm">After Tax Income</p>
              <p className="text-lg font-semibold text-green-400">
                ${((income || 0) - (tax || 0)).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>

      {alerts && alerts.length > 0 && (
        <div className="card">
          <div className="flex items-center mb-6">
            <TrendingUp className="h-6 w-6 text-purple-500 mr-3" />
            <h3 className="text-lg font-semibold text-white">Compliance Alerts</h3>
          </div>

          <div className="space-y-3">
            {alerts.map((alert, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border ${getAlertBgColor(alert.type)}`}
              >
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-0.5">
                    {getAlertIcon(alert.type)}
                  </div>
                  <div className="ml-3 flex-1">
                    <p className="text-white text-sm">{alert.message}</p>
                    {alert.action && (
                      <p className="text-gray-400 text-xs mt-1">
                        Action: {alert.action}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
