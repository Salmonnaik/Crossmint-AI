import { getByUserId } from '../services/dbService.js'
import { calculateTax, getComplianceAlerts } from '../services/taxService.js'

export const getTaxEstimate = async (req, res) => {
  try {
    const userId = req.user?.id
    const { country = 'US', year = new Date().getFullYear() } = req.query
    
    const income = await getByUserId('income', userId)
    const totalIncome = income.reduce((sum, item) => sum + item.amount, 0)
    
    const taxCalculation = calculateTax(totalIncome, country, parseInt(year))
    const alerts = getComplianceAlerts(totalIncome, country)
    
    res.json({
      ...taxCalculation,
      alerts,
      incomeRecords: income.length
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const getTaxSummary = async (req, res) => {
  try {
    const userId = req.user?.id
    const income = await getByUserId('income', userId)
    
    const monthlyIncome = {}
    income.forEach(item => {
      const month = new Date(item.date).toISOString().slice(0, 7)
      monthlyIncome[month] = (monthlyIncome[month] || 0) + item.amount
    })
    
    const quarterlyIncome = {}
    Object.entries(monthlyIncome).forEach(([month, amount]) => {
      const quarter = Math.ceil(new Date(month).getMonth() / 3)
      const year = new Date(month).getFullYear()
      const quarterKey = `${year}-Q${quarter}`
      quarterlyIncome[quarterKey] = (quarterlyIncome[quarterKey] || 0) + amount
    })
    
    res.json({
      monthlyIncome,
      quarterlyIncome,
      totalIncome: income.reduce((sum, item) => sum + item.amount, 0),
      totalTransactions: income.length
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}
