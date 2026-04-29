'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Home() {
  const router = useRouter()
  const [form, setForm] = useState({
    name: '',
    email: '',
    businessType: '',
    budget: '',
    vision: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Create client ID and store data
    const clientId = `client_${Date.now()}`
    const clientData = {
      ...form,
      createdAt: new Date().toISOString(),
      step: 0,
      agents: {
        brand: { complete: false, data: {} },
        website: { complete: false, data: {} },
        social: { complete: false, data: {} },
        finance: { complete: false, data: {} },
        business: { complete: false, data: {} }
      }
    }

    // Store in localStorage for demo (in production, use database)
    localStorage.setItem(`brandforge_${clientId}`, JSON.stringify(clientData))

    // Redirect to studio
    setTimeout(() => {
      router.push(`/studio/${clientId}`)
    }, 500)
  }

  const businessTypes = [
    'Fashion & Apparel',
    'Food & Beverage',
    'Beauty & Cosmetics',
    'Tech & SaaS',
    'Fitness & Wellness',
    'Art & Design',
    'Coaching & Consulting',
    'E-commerce',
    'Other'
  ]

  const budgets = [
    'Under $1,000',
    '$1,000 - $5,000',
    '$5,000 - $10,000',
    '$10,000 - $25,000',
    '$25,000+'
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <span className="text-xl">⚡</span>
            </div>
            <span className="text-xl font-bold">BrandForge</span>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Copy */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              AI-Powered Business Building
            </div>

            <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              Your brand, built by{' '}
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                AI agents
              </span>
            </h1>

            <p className="text-xl text-zinc-400 leading-relaxed mb-8">
              5 AI agents work together to build your complete business: brand name, logo, 
              website, Instagram strategy, financial plan, and loan guidance. Everything 
              you need to launch.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <div className="flex items-center gap-2 text-sm text-zinc-400">
                <span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs">✓</span>
                Logo & Brand Identity
              </div>
              <div className="flex items-center gap-2 text-sm text-zinc-400">
                <span className="w-6 h-6 rounded-full bg-secondary/20 text-secondary flex items-center justify-center text-xs">✓</span>
                Website Built
              </div>
              <div className="flex items-center gap-2 text-sm text-zinc-400">
                <span className="w-6 h-6 rounded-full bg-accent/20 text-accent flex items-center justify-center text-xs">✓</span>
                Business Plan
              </div>
            </div>
          </div>

          {/* Right - Form */}
          <div className="bg-surface border border-border rounded-2xl p-8">
            <h2 className="text-2xl font-bold mb-6">Start Building Your Brand</h2>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">Your Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({...form, name: e.target.value})}
                  className="w-full px-4 py-3 bg-background border border-border rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-primary transition-colors"
                  placeholder="Jane Smith"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({...form, email: e.target.value})}
                  className="w-full px-4 py-3 bg-background border border-border rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-primary transition-colors"
                  placeholder="jane@company.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">Business Type</label>
                <select
                  required
                  value={form.businessType}
                  onChange={(e) => setForm({...form, businessType: e.target.value})}
                  className="w-full px-4 py-3 bg-background border border-border rounded-xl text-white focus:outline-none focus:border-primary transition-colors"
                >
                  <option value="">Select your industry</option>
                  {businessTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">Budget</label>
                <select
                  required
                  value={form.budget}
                  onChange={(e) => setForm({...form, budget: e.target.value})}
                  className="w-full px-4 py-3 bg-background border border-border rounded-xl text-white focus:outline-none focus:border-primary transition-colors"
                >
                  <option value="">Select your budget</option>
                  {budgets.map(b => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">Your Vision</label>
                <textarea
                  required
                  value={form.vision}
                  onChange={(e) => setForm({...form, vision: e.target.value})}
                  rows={3}
                  className="w-full px-4 py-3 bg-background border border-border rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-primary transition-colors resize-none"
                  placeholder="I want to create a sustainable fashion brand that..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-gradient-to-r from-primary to-secondary rounded-xl font-bold text-lg hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="typing-dot w-2 h-2 rounded-full bg-white" />
                    <span className="typing-dot w-2 h-2 rounded-full bg-white" />
                    <span className="typing-dot w-2 h-2 rounded-full bg-white" />
                    Building...
                  </span>
                ) : (
                  'Start Building ⚡'
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Agents Section */}
      <section className="bg-surface border-t border-border py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-4">5 AI Agents, 1 Complete Business</h2>
          <p className="text-zinc-400 text-center mb-12 max-w-2xl mx-auto">
            Each agent specializes in a key area of your business. They work together, 
            sharing context to build something cohesive.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { emoji: '🎨', name: 'Brand Agent', desc: 'Names, logos, identity', color: 'from-pink-500 to-rose-500' },
              { emoji: '🌐', name: 'Website Agent', desc: 'Landing page, full site', color: 'from-blue-500 to-cyan-500' },
              { emoji: '📸', name: 'Social Agent', desc: 'Instagram strategy & content', color: 'from-purple-500 to-indigo-500' },
              { emoji: '💰', name: 'Finance Agent', desc: 'Pricing, loans, margins', color: 'from-amber-500 to-orange-500' },
              { emoji: '📋', name: 'Business Agent', desc: 'Plan, milestones, next steps', color: 'from-emerald-500 to-teal-500' },
            ].map((agent) => (
              <div key={agent.name} className="bg-background border border-border rounded-2xl p-6 hover:border-primary/50 transition-colors">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${agent.color} flex items-center justify-center text-2xl mb-4`}>
                  {agent.emoji}
                </div>
                <h3 className="font-bold mb-1">{agent.name}</h3>
                <p className="text-sm text-zinc-400">{agent.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
