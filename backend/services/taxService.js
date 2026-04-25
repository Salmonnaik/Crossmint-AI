export const calculateTax = (income, country, taxYear = new Date().getFullYear()) => {
  const taxRates = {
    'US': {
      brackets: [
        { min: 0, max: 11000, rate: 0.10 },
        { min: 11001, max: 44725, rate: 0.12 },
        { min: 44726, max: 95375, rate: 0.22 },
        { min: 95376, max: 182050, rate: 0.24 },
        { min: 182051, max: 231250, rate: 0.32 },
        { min: 231251, max: 578125, rate: 0.35 },
        { min: 578126, max: Infinity, rate: 0.37 }
      ]
    },
    'SG': {
      brackets: [
        { min: 0, max: 20000, rate: 0.00 },
        { min: 20001, max: 30000, rate: 0.02 },
        { min: 30001, max: 40000, rate: 0.035 },
        { min: 40001, max: 80000, rate: 0.07 },
        { min: 80001, max: 120000, rate: 0.115 },
        { min: 120001, max: 160000, rate: 0.15 },
        { min: 160001, max: 200000, rate: 0.18 },
        { min: 200001, max: 240000, rate: 0.19 },
        { min: 240001, max: 280000, rate: 0.195 },
        { min: 280001, max: 320000, rate: 0.20 },
        { min: 320001, max: 500000, rate: 0.22 },
        { min: 500001, max: 1000000, rate: 0.23 },
        { min: 1000001, max: Infinity, rate: 0.24 }
      ]
    },
    'MY': {
      brackets: [
        { min: 0, max: 5000, rate: 0.00 },
        { min: 5001, max: 20000, rate: 0.01 },
        { min: 20001, max: 35000, rate: 0.03 },
        { min: 35001, max: 50000, rate: 0.08 },
        { min: 50001, max: 70000, rate: 0.13 },
        { min: 70001, max: 100000, rate: 0.21 },
        { min: 100001, max: 250000, rate: 0.24 },
        { min: 250001, max: 400000, rate: 0.245 },
        { min: 400001, max: 600000, rate: 0.25 },
        { min: 600001, max: 1000000, rate: 0.26 },
        { min: 1000001, max: 2000000, rate: 0.28 },
        { min: 2000001, max: Infinity, rate: 0.30 }
      ]
    }
  }

  const rates = taxRates[country] || taxRates['US']
  let tax = 0
  let remainingIncome = income

  for (const bracket of rates.brackets) {
    if (remainingIncome <= 0) break
    
    const taxableInBracket = Math.min(remainingIncome, bracket.max - bracket.min + 1)
    tax += taxableInBracket * bracket.rate
    remainingIncome -= taxableInBracket
  }

  return {
    income,
    tax,
    effectiveRate: income > 0 ? (tax / income) * 100 : 0,
    country,
    taxYear
  }
}

export const getComplianceAlerts = (income, country) => {
  const alerts = []
  
  if (income > 100000) {
    alerts.push({
      type: 'warning',
      message: `High income detected. Consider quarterly tax payments in ${country}.`,
      action: 'Consult with tax advisor'
    })
  }
  
  if (country === 'US' && income > 600) {
    alerts.push({
      type: 'info',
      message: 'You may need to file Form 1040 and Schedule C for self-employment income.',
      action: 'Prepare tax documents'
    })
  }
  
  if (income > 20000) {
    alerts.push({
      type: 'success',
      message: 'Consider setting aside 25-30% of income for taxes.',
      action: 'Create tax savings account'
    })
  }

  return alerts
}
