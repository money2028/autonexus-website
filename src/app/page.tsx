import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="px-6 py-4">
        <nav className="flex justify-between items-center max-w-7xl mx-auto">
          <div className="text-2xl font-bold text-indigo-800">AutoNexus</div>
          <div className="hidden md:flex space-x-8">
            <Link href="/features" className="text-gray-700 hover:text-indigo-600">Features</Link>
            <Link href="/pricing" className="text-gray-700 hover:text-indigo-600">Pricing</Link>
            <Link href="/resources" className="text-gray-700 hover:text-indigo-600">Resources</Link>
            <Link href="/about" className="text-gray-700 hover:text-indigo-600">About</Link>
          </div>
          <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
            Get Started
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            AI Agents That
            <span className="text-indigo-600"> Automate Your Business</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto">
            Build intelligent AI agents that handle customer support, sales leads, data analysis, 
            and complex workflows. Enterprise-grade automation with zero maintenance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-indigo-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-indigo-700 transition-colors">
              Start Free Trial
            </button>
            <button className="border-2 border-indigo-600 text-indigo-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-indigo-50 transition-colors">
              Schedule Demo
            </button>
          </div>
        </div>

        {/* Features Preview */}
        <div className="mt-24 grid md:grid-cols-3 gap-8">
          {[
            { title: 'Customer Support AI', description: '24/7 automated customer service with human-like responses' },
            { title: 'Sales Lead Qualifier', description: 'Automatically screen and follow up on sales leads' },
            { title: 'Workflow Automation', description: 'Connect your CRM, email, and calendar in intelligent workflows' }
          ].map((feature, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-24 bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <div className="text-2xl font-bold mb-4">AutoNexus</div>
            <p className="text-gray-400 mb-6">AI Agent Development & Enterprise Automation</p>
            <div className="flex justify-center space-x-6">
              <Link href="/privacy" className="text-gray-400 hover:text-white">Privacy</Link>
              <Link href="/terms" className="text-gray-400 hover:text-white">Terms</Link>
              <Link href="/contact" className="text-gray-400 hover:text-white">Contact</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}