import { useState, useEffect } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import Sidebar from '../components/Sidebar'
import StatsCards from '../components/dashboard/StatsCards'
import AddIncomeForm from '../components/dashboard/AddIncomeForm'
import IncomeTable from '../components/dashboard/IncomeTable'
import TaxSummary from '../components/dashboard/TaxSummary'
import AlertsPanel from '../components/dashboard/AlertsPanel'

export default function Dashboard() {
  const { user } = useAuth()
  const [income, setIncome] = useState([])
  const [stats, setStats] = useState({})
  const [taxData, setTaxData] = useState({})
  const [sidebarOpen, setSidebarOpen] = useState(true)

  useEffect(() => {
    if (user) {
      fetchIncome()
      fetchStats()
      fetchTaxData()
    }
  }, [user])

  const fetchIncome = async () => {
    try {
      const response = await fetch('/api/income')
      if (response.ok) {
        const data = await response.json()
        setIncome(data)
      }
    } catch (error) {
      console.error('Error fetching income:', error)
    }
  }

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/income/stats')
      if (response.ok) {
        const data = await response.json()
        setStats(data)
      }
    } catch (error) {
      console.error('Error fetching stats:', error)
    }
  }

  const fetchTaxData = async () => {
    try {
      const response = await fetch('/api/tax/estimate?country=SG')
      if (response.ok) {
        const data = await response.json()
        setTaxData(data)
      }
    } catch (error) {
      console.error('Error fetching tax data:', error)
    }
  }

  const handleAddIncome = async (newIncome) => {
    try {
      const response = await fetch('/api/income', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newIncome),
      })
      
      if (response.ok) {
        fetchIncome()
        fetchStats()
        fetchTaxData()
      }
    } catch (error) {
      console.error('Error adding income:', error)
    }
  }

  const handleDeleteIncome = async (id) => {
    try {
      const response = await fetch(`/api/income/${id}`, {
        method: 'DELETE',
      })
      
      if (response.ok) {
        fetchIncome()
        fetchStats()
        fetchTaxData()
      }
    } catch (error) {
      console.error('Error deleting income:', error)
    }
  }

  const handleEditIncome = (incomeItem) => {
    console.log('Edit income:', incomeItem)
  }

  if (!user) {
    return <Navigate to="/login" />
  }

  return (
    <div className="flex h-screen bg-gray-900">
      <Sidebar isOpen={sidebarOpen} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-gray-800 border-b border-gray-700 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="text-gray-400 hover:text-white mr-4"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <h1 className="text-2xl font-bold gradient-text">Dashboard</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-gray-300">Welcome back!</span>
              <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">
                  {user.email?.charAt(0).toUpperCase()}
                </span>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-900">
          <div className="container mx-auto px-6 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                <StatsCards stats={stats} />
                <IncomeTable 
                  income={income}
                  onDeleteIncome={handleDeleteIncome}
                  onEditIncome={handleEditIncome}
                />
              </div>
              
              <div className="space-y-8">
                <AddIncomeForm onAddIncome={handleAddIncome} />
                <TaxSummary taxData={taxData} />
                <AlertsPanel />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
