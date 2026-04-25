import { Check } from 'lucide-react'
import { Link } from 'react-router-dom'

const plans = [
  {
    name: 'Starter',
    price: 'Free',
    description: 'Perfect for getting started',
    features: [
      'Track up to 50 transactions',
      'Basic tax estimation',
      'Monthly reports',
      'Email support',
    ],
    highlighted: false,
  },
  {
    name: 'Professional',
    price: '$19',
    priceUnit: '/month',
    description: 'For serious freelancers',
    features: [
      'Unlimited transactions',
      'Advanced AI tax calculator',
      'Real-time compliance alerts',
      'Priority support',
      'CSV export',
      'Multiple currencies',
    ],
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: '$49',
    priceUnit: '/month',
    description: 'For growing businesses',
    features: [
      'Everything in Professional',
      'Team collaboration',
      'API access',
      'Custom integrations',
      'Dedicated account manager',
      'Advanced analytics',
    ],
    highlighted: false,
  },
]

export default function Pricing() {
  return (
    <div className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Simple, Transparent
            <span className="gradient-text block">Pricing Plans</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Choose the perfect plan for your freelance business needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`card relative ${
                plan.highlighted
                  ? 'ring-2 ring-purple-500 transform scale-105'
                  : ''
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-primary text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  {plan.priceUnit && (
                    <span className="text-gray-400">{plan.priceUnit}</span>
                  )}
                </div>
                <p className="text-gray-300">{plan.description}</p>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/signup"
                className={`w-full text-center py-3 rounded-lg font-semibold transition-colors ${
                  plan.highlighted
                    ? 'btn-primary'
                    : 'btn-secondary'
                }`}
              >
                Get Started
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
