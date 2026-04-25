import { useState } from 'react'
import { Plus, X } from 'lucide-react'
import Button from '../Button'
import Input from '../Input'
import { DollarSign, Calendar, FileText } from 'lucide-react'

export default function AddIncomeForm({ onAddIncome }) {
  const [isOpen, setIsOpen] = useState(false)
  const [formData, setFormData] = useState({
    amount: '',
    source: '',
    date: new Date().toISOString().split('T')[0],
    description: '',
    currency: 'USD'
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.amount && formData.source) {
      onAddIncome({
        ...formData,
        amount: parseFloat(formData.amount)
      })
      setFormData({
        amount: '',
        source: '',
        date: new Date().toISOString().split('T')[0],
        description: '',
        currency: 'USD'
      })
      setIsOpen(false)
    }
  }

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="w-full"
      >
        <Plus className="mr-2 h-4 w-4" />
        Add Income
      </Button>
    )
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Add New Income</h3>
        <button
          onClick={() => setIsOpen(false)}
          className="text-gray-400 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Amount"
            name="amount"
            type="number"
            step="0.01"
            placeholder="0.00"
            value={formData.amount}
            onChange={handleChange}
            icon={<DollarSign className="h-5 w-5 text-gray-400" />}
            required
          />
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Currency
            </label>
            <select
              name="currency"
              value={formData.currency}
              onChange={handleChange}
              className="input-field w-full"
            >
              <option value="USD">USD</option>
              <option value="SGD">SGD</option>
              <option value="MYR">MYR</option>
              <option value="EUR">EUR</option>
              <option value="GBP">GBP</option>
            </select>
          </div>
        </div>

        <Input
          label="Source/Client"
          name="source"
          placeholder="e.g., Upwork, Client Name"
          value={formData.source}
          onChange={handleChange}
          icon={<FileText className="h-5 w-5 text-gray-400" />}
          required
        />

        <Input
          label="Date"
          name="date"
          type="date"
          value={formData.date}
          onChange={handleChange}
          icon={<Calendar className="h-5 w-5 text-gray-400" />}
          required
        />

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Description (Optional)
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Add notes about this income..."
            className="input-field w-full h-24 resize-none"
          />
        </div>

        <div className="flex space-x-3 pt-4">
          <Button type="submit" className="flex-1">
            Add Income
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => setIsOpen(false)}
            className="flex-1"
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  )
}
