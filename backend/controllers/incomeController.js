import { getAll, getById, create, update, remove, getByUserId } from '../services/dbService.js'

export const getAllIncome = async (req, res) => {
  try {
    const userId = req.user?.id
    const income = await getByUserId('income', userId)
    res.json(income)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const getIncomeById = async (req, res) => {
  try {
    const { id } = req.params
    const income = await getById('income', id)
    res.json(income)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const createIncome = async (req, res) => {
  try {
    const userId = req.user?.id
    const incomeData = { ...req.body, user_id: userId }
    const income = await create('income', incomeData)
    res.status(201).json(income)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const updateIncome = async (req, res) => {
  try {
    const { id } = req.params
    const income = await update('income', id, req.body)
    res.json(income)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const deleteIncome = async (req, res) => {
  try {
    const { id } = req.params
    await remove('income', id)
    res.json({ message: 'Income record deleted successfully' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const getIncomeStats = async (req, res) => {
  try {
    const userId = req.user?.id
    const income = await getByUserId('income', userId)
    
    const totalIncome = income.reduce((sum, item) => sum + item.amount, 0)
    const thisMonth = income.filter(item => {
      const itemDate = new Date(item.date)
      const now = new Date()
      return itemDate.getMonth() === now.getMonth() && itemDate.getFullYear() === now.getFullYear()
    }).reduce((sum, item) => sum + item.amount, 0)
    
    res.json({
      totalIncome,
      thisMonth,
      totalTransactions: income.length
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}
