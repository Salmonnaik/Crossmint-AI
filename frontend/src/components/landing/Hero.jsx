import { Link } from 'react-router-dom'
import { ArrowRight, Globe, Shield, TrendingUp } from 'lucide-react'

export default function Hero() {
  return (
    <div className="relative overflow-hidden bg-gray-900">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-blue-900/20"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-white mb-6">
            Get Paid Globally.
            <span className="gradient-text block">Stay Compliant Automatically.</span>
          </h1>
          
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Crossmint AI helps freelancers in Southeast Asia manage global payments and tax compliance 
            with AI-powered tools. Track income, estimate taxes, and receive compliance alerts—all in one place.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to="/signup" className="btn-primary text-lg px-8 py-4 inline-flex items-center justify-center">
              Get Started Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link to="/dashboard" className="btn-secondary text-lg px-8 py-4">
              View Demo
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <div className="bg-gradient-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Global Payments</h3>
              <p className="text-gray-400">Track payments from multiple countries and currencies</p>
            </div>
            
            <div className="text-center">
              <div className="bg-gradient-secondary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Tax Compliance</h3>
              <p className="text-gray-400">AI-powered tax estimation for Southeast Asian countries</p>
            </div>
            
            <div className="text-center">
              <div className="bg-gradient-accent w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Smart Analytics</h3>
              <p className="text-gray-400">Real-time insights and compliance alerts</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
