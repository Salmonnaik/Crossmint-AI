import { DollarSign, TrendingUp, FileText, AlertTriangle } from 'lucide-react'

export default function StatsCards({ stats }) {
  const cards = [
    {
      title: 'Total Income',
      value: `$${stats?.totalIncome?.toLocaleString() || '0'}`,
      change: '+12.5%',
      icon: DollarSign,
      color: 'from-green-500 to-emerald-600'
    },
    {
      title: 'This Month',
      value: `$${stats?.thisMonth?.toLocaleString() || '0'}`,
      change: '+8.2%',
      icon: TrendingUp,
      color: 'from-blue-500 to-cyan-600'
    },
    {
      title: 'Transactions',
      value: stats?.totalTransactions || '0',
      change: '+15.3%',
      icon: FileText,
      color: 'from-purple-500 to-pink-600'
    },
    {
      title: 'Tax Estimate',
      value: `$${Math.round((stats?.totalIncome || 0) * 0.25).toLocaleString()}`,
      change: 'Estimated',
      icon: AlertTriangle,
      color: 'from-orange-500 to-red-600'
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <div key={index} className="card">
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 bg-gradient-to-r ${card.color} rounded-lg flex items-center justify-center`}>
              <card.icon className="h-6 w-6 text-white" />
            </div>
            <span className="text-sm text-green-400 font-medium">{card.change}</span>
          </div>
          <h3 className="text-gray-400 text-sm font-medium mb-1">{card.title}</h3>
          <p className="text-2xl font-bold text-white">{card.value}</p>
        </div>
      ))}
    </div>
  )
}
