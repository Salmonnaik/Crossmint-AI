import { Database, Bell, FileText, BarChart, Lock, Smartphone } from 'lucide-react'

const features = [
  {
    icon: Database,
    title: 'Payment Tracking',
    description: 'Manually add income or import CSV files from payment platforms. Support for multiple currencies.',
  },
  {
    icon: BarChart,
    title: 'AI Tax Estimator',
    description: 'Get accurate tax calculations for Singapore, Malaysia, Philippines, and other Southeast Asian countries.',
  },
  {
    icon: Bell,
    title: 'Compliance Alerts',
    description: 'Receive notifications about tax deadlines, filing requirements, and regulatory changes.',
  },
  {
    icon: FileText,
    title: 'Income Dashboard',
    description: 'Visualize your earnings with interactive charts and detailed financial reports.',
  },
  {
    icon: Lock,
    title: 'Secure & Private',
    description: 'Bank-level encryption and data protection. Your financial information stays confidential.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Ready',
    description: 'Access your account from any device. Responsive design works perfectly on smartphones and tablets.',
  },
]

export default function Features() {
  return (
    <div className="py-20 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Everything You Need to Manage
            <span className="gradient-text block">Global Freelance Income</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Powerful features designed specifically for freelancers in Southeast Asia
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="card text-center">
              <div className="bg-gradient-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <feature.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">{feature.title}</h3>
              <p className="text-gray-300">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
