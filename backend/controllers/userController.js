import { getById, update } from '../services/dbService.js'

export const getUserProfile = async (req, res) => {
  try {
    const userId = req.user?.id
    const user = await getById('users', userId)
    res.json(user)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const updateUserProfile = async (req, res) => {
  try {
    const userId = req.user?.id
    const user = await update('users', userId, req.body)
    res.json(user)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const getUserSettings = async (req, res) => {
  try {
    const userId = req.user?.id
    const user = await getById('users', userId)
    res.json({
      currency: user?.currency || 'USD',
      taxCountry: user?.tax_country || 'US',
      notifications: user?.notifications !== false
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}
