import express from 'express'
import { getUserProfile, updateUserProfile, getUserSettings } from '../controllers/userController.js'

const router = express.Router()

router.get('/profile', getUserProfile)
router.put('/profile', updateUserProfile)
router.get('/settings', getUserSettings)

export default router
