'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function Home() {
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null)

  const features = [
    {
      title: 'Real-time Expert Consultations',
      description: 'Connect instantly with internal experts via video, audio, or chat',
      icon: '🎥'
    },
    {
      title: 'Multi-tenant Architecture',
      description: 'Secure, isolated workspaces for each organization',
      icon: '🏢'
    },
    {
      title: 'PayPal Integration',
      description: 'Automated subscription billing and invoicing',
      icon: '💳'
    },
    {
      title: 'Advanced Analytics',
      description: 'Track ROI, usage metrics, and team performance',
      icon: '📊'
    },
    {
      title: 'SSO & RBAC',
      description: 'Enterprise-grade security with role-based access control',
      icon: '🔐'
    },
    {
      title: 'WebSocket Notifications',
      description: 'Real-time updates and instant notifications',
      icon: '🔔'
    }
  ]

  const plans = [
    {
      name: 'Starter',
      price: 299,
      features: ['50 users', '100 hours/month', 'Basic analytics', 'Email support']
    },
    {
      name: 'Professional',
      price: 799,
      features: ['200 users', 'Unlimited hours', 'Advanced analytics', 'SSO integration', 'Priority support'],
      popular: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      features: ['Unlimited users', 'White-label', 'Custom integrations', '24/7 support']
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-primary-600">SkillSwap Live</h1>
          <div className="space-x-4">
            <Link href="/login" className="text-gray-700 hover:text-primary-600">
              Login
            </Link>
            <Link href="/signup" className="btn-primary">
              Start Free Trial
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-5xl font-bold text-gray-900 mb-6">
          Enterprise Expert Consultation Platform
        </h2>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Connect your team with internal experts instantly. Real-time video consultations, 
          automated billing, and powerful analytics for modern organizations.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/signup" className="btn-primary text-lg px-8 py-3">
            Get Started Free
          </Link>
          <Link href="/demo" className="btn-secondary text-lg px-8 py-3">
            Schedule Demo
          </Link>
        </div>
        
        <div className="mt-12 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-600">99.9%</div>
            <div className="text-gray-600">Uptime SLA</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-600">10k+</div>
            <div className="text-gray-600">Active Users</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-600">500+</div>
            <div className="text-gray-600">Companies</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h3 className="text-3xl font-bold text-center mb-12">Built for Enterprise Scale</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={\card transition-all duration-300 \\}
              onMouseEnter={() => setHoveredFeature(index)}
              onMouseLeave={() => setHoveredFeature(null)}
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h4 className="text-xl font-semibold mb-2">{feature.title}</h4>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center mb-12">Simple, Transparent Pricing</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={\card \\}
              >
                {plan.popular && (
                  <span className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-primary-600 text-white px-4 py-1 rounded-full text-sm">
                    Most Popular
                  </span>
                )}
                <h4 className="text-2xl font-bold mb-2">{plan.name}</h4>
                <div className="text-4xl font-bold text-primary-600 mb-6">
                  {typeof plan.price === 'number' ? \\$\\ : plan.price}
                  {typeof plan.price === 'number' && <span className="text-lg text-gray-600">/month</span>}
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center">
                      <span className="text-green-500 mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className={\w-full \\}>
                  {typeof plan.price === 'number' ? 'Start Trial' : 'Contact Sales'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-lg mb-4">SkillSwap Live - B2B SaaS Platform</p>
          <p className="text-gray-400">Built with Next.js, TypeScript, and PayPal Integration</p>
          <div className="mt-6 space-x-6">
            <Link href="/privacy" className="text-gray-400 hover:text-white">Privacy</Link>
            <Link href="/terms" className="text-gray-400 hover:text-white">Terms</Link>
            <Link href="/docs" className="text-gray-400 hover:text-white">API Docs</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
