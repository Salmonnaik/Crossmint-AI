import express from 'express'
import { 
  getAllIncome, 
  getIncomeById, 
  createIncome, 
  updateIncome, 
  deleteIncome,
  getIncomeStats 
} from '../controllers/incomeController.js'

const router = express.Router()

router.get('/', getAllIncome)
router.get('/stats', getIncomeStats)
router.get('/:id', getIncomeById)
router.post('/', createIncome)
router.put('/:id', updateIncome)
router.delete('/:id', deleteIncome)

export default router
