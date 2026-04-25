import express from 'express'
import { getTaxEstimate, getTaxSummary } from '../controllers/taxController.js'

const router = express.Router()

router.get('/estimate', getTaxEstimate)
router.get('/summary', getTaxSummary)

export default router
