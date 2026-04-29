'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface ClientData {
  name: string
  email: string
  businessType: string
  budget: string
  vision: string
  step: number
  agents: {
    brand: { complete: boolean; data: any }
    website: { complete: boolean; data: any }
    social: { complete: boolean; data: any }
    finance: { complete: boolean; data: any }
    business: { complete: boolean; data: any }
  }
}

const STEPS = [
  { id: 'brand', name: 'Brand', icon: '🎨', color: 'pink' },
  { id: 'website', name: 'Website', icon: '🌐', color: 'blue' },
  { id: 'social', name: 'Social', icon: '📸', color: 'purple' },
  { id: 'finance', name: 'Finance', icon: '💰', color: 'amber' },
  { id: 'business', name: 'Plan', icon: '📋', color: 'emerald' },
]

export default function StudioPage({ params }: { params: { clientId: string } }) {
  const [client, setClient] = useState<ClientData | null>(null)
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    const data = localStorage.getItem(`brandforge_${params.clientId}`)
    if (data) {
      setClient(JSON.parse(data))
    }
  }, [params.clientId])

  if (!client) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="typing-dot w-3 h-3 rounded-full bg-primary mx-auto mb-4" />
          <p className="text-zinc-400">Loading your workspace...</p>
        </div>
      </div>
    )
  }

  const currentStep = STEPS[activeStep]
  const progress = ((activeStep + 1) / STEPS.length) * 100

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-surface">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <span className="text-xl">⚡</span>
            </div>
            <span className="text-xl font-bold">BrandForge</span>
          </Link>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="font-medium">Welcome, {client.name}</p>
              <p className="text-sm text-zinc-400">{client.email}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-bold">
              {client.name.charAt(0)}
            </div>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="border-b border-border bg-surface">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-zinc-400">
              Step {activeStep + 1} of {STEPS.length}: {currentStep.name} Agent
            </span>
            <span className="text-sm font-medium text-primary">{Math.round(progress)}%</span>
          </div>
          <div className="h-2 bg-border rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Step Pills */}
          <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
            {STEPS.map((step, i) => (
              <button
                key={step.id}
                onClick={() => setActiveStep(i)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  i === activeStep 
                    ? 'bg-primary text-white' 
                    : i < activeStep
                    ? 'bg-emerald-500/20 text-emerald-400'
                    : 'bg-border text-zinc-400'
                }`}
              >
                <span>{step.icon}</span>
                {step.name}
                {i < activeStep && <span>✓</span>}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Agent Workspace */}
          <div className="lg:col-span-2">
            <StudioPanel 
              agent={currentStep} 
              clientId={params.clientId}
              clientData={client}
            />
          </div>

          {/* Sidebar - Assets & Info */}
          <div className="space-y-6">
            {/* Client Info Card */}
            <div className="bg-surface border border-border rounded-2xl p-6">
              <h3 className="font-bold mb-4">Your Vision</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-zinc-400">Industry:</span>
                  <span className="ml-2 text-white">{client.businessType}</span>
                </div>
                <div>
                  <span className="text-zinc-400">Budget:</span>
                  <span className="ml-2 text-white">{client.budget}</span>
                </div>
                <div className="pt-2 border-t border-border">
                  <p className="text-zinc-400 mb-1">Vision:</p>
                  <p className="text-white">{client.vision}</p>
                </div>
              </div>
            </div>

            {/* Generated Assets */}
            <div className="bg-surface border border-border rounded-2xl p-6">
              <h3 className="font-bold mb-4">Generated Assets</h3>
              {client.agents.brand.complete && (
                <div className="space-y-3">
                  <AssetItem emoji="🎨" name="Brand Logo" status="Ready" />
                  <AssetItem emoji="📝" name="Brand Guidelines" status="Ready" />
                </div>
              )}
              {client.agents.website.complete && (
                <AssetItem emoji="🌐" name="Website" status="Ready" />
              )}
              {client.agents.social.complete && (
                <AssetItem emoji="📸" name="Social Strategy" status="Ready" />
              )}
              {client.agents.finance.complete && (
                <AssetItem emoji="💰" name="Financial Plan" status="Ready" />
              )}
              {client.agents.business.complete && (
                <AssetItem emoji="📋" name="Business Plan" status="Ready" />
              )}
              {!client.agents.brand.complete && (
                <p className="text-zinc-500 text-sm">Complete each agent step to generate assets...</p>
              )}
            </div>

            {/* Quick Actions */}
            <div className="bg-surface border border-border rounded-2xl p-6">
              <h3 className="font-bold mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <button className="w-full px-4 py-3 bg-background border border-border rounded-xl text-left text-sm hover:border-primary transition-colors">
                  Download All Assets
                </button>
                <button className="w-full px-4 py-3 bg-background border border-border rounded-xl text-left text-sm hover:border-primary transition-colors">
                  Export Business Plan PDF
                </button>
                <button className="w-full px-4 py-3 bg-background border border-border rounded-xl text-left text-sm hover:border-primary transition-colors">
                  Share Progress
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function AssetItem({ emoji, name, status }: { emoji: string; name: string; status: string }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-border last:border-0">
      <div className="flex items-center gap-3">
        <span>{emoji}</span>
        <span className="text-sm">{name}</span>
      </div>
      <span className="text-xs text-emerald-400 font-medium">{status}</span>
    </div>
  )
}

function StudioPanel({ agent, clientId, clientData }: { agent: any; clientId: string; clientData: ClientData }) {
  const [messages, setMessages] = useState<{role: 'agent' | 'user'; content: string}[]>([])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [generationStep, setGenerationStep] = useState<'chat' | 'generating' | 'done'>('chat')

  useEffect(() => {
    // Initialize with agent greeting
    const greetings: Record<string, string> = {
      brand: `Hi ${clientData.name}! 👋 I'm the **Brand Agent**. My job is to help you discover the perfect brand name and create a logo you'll love.

Based on what you told me, you're starting a **${clientData.businessType}** business with a budget of **${clientData.budget}**.

Your vision: *"${clientData.vision}"*

To get started, I have a few quick questions:
1. **Style vibe** — Do you prefer minimal/modern, bold/playful, luxury/premium, or edgy/street?
2. **Target audience** — Who is your ideal customer? (age, lifestyle, values)
3. **Color preferences** — Any colors you DEFINITELY want or want to avoid?

Take your time — the more detail, the better your brand will be! 🎨`,
      website: `Hey ${clientData.name}! 👋 I'm the **Website Agent**. I'll build your brand's website based on the identity we created.

Let me ask a few questions to make this perfect:
1. **Website type** — Do you want a landing page (single page), full website (multiple pages), or online store?
2. **Key features** — Contact form, email signup, product gallery, booking system?
3. **Must-have pages** — About, Services, Portfolio, Testimonials?

Once you answer, I'll build your complete website that you can preview and download! 🌐`,
      social: `Hey ${clientData.name}! 📸 I'm the **Social Agent**. I'll create your Instagram strategy and content calendar.

Let's figure out your social presence:
1. **Instagram goals** — Brand awareness, drive sales, build community, or all three?
2. **Posting frequency** — Daily, 3-5x per week, or weekly?
3. **Content types** — Photos, videos, reels, Stories, or mix of everything?

I'll give you a 30-day content calendar, caption templates, and hashtag strategy!`,
      finance: `Hey ${clientData.name}! 💰 I'm the **Finance Agent**. I'll help you figure out product pricing, find funding options, and plan your business finances.

Let's get smart about money:
1. **Initial investment** — How much can you comfortably invest right now?
2. **Product type** — Are you selling products (physical/digital) or services?
3. **Goal** — First $1K, $10K, or full-time income?

I'll create a pricing strategy, profit margin calculator, and loan/funding recommendations!`,
      business: `Hey ${clientData.name}! 📋 I'm the **Business Agent**. I'll create your complete business plan and roadmap.

This is where everything comes together:
1. **Timeline** — When do you want to launch?
2. **Challenges** — Any concerns or obstacles you're worried about?
3. **Support** — Do you need help with legal, accounting, or marketing?

I'll create a full business plan, 90-day action plan, and milestone tracker!`,
    }

    setMessages([{ role: 'agent', content: greetings[agent.id] || 'Hello! How can I help you?' }])
  }, [agent.id, clientData.name, clientData.businessType, clientData.budget, clientData.vision])

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage = input
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: userMessage }])
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const responses: Record<string, string[]> = {
        brand: [
          `Great choices! Based on your vision and style preferences, I've generated 5 brand name options:\n\n**1. Lumière** — French for "light", perfect for a premium sustainable feel\n**2. Verdant** — Rich and natural, ideal for eco-conscious brands\n**3. Terra** — Earthy and grounded, timeless appeal\n**4. Haven** — A place of comfort and trust\n**5. Élevate** — French-inspired, suggests elevation and premium quality\n\nWhich one resonates with you? Or should I generate 5 more? 🎨`,
          `Love it! Now let's create your logo. I'm generating SVG options based on your brand name and style preferences.`,
          `Your logo package is ready! It includes:\n• Primary logo (full color)\n• Logo variation (icon only)\n• Black & white version\n• Social media avatar\n\nClick any logo to download the SVG! 🎨`,
        ],
        website: [
          `Perfect! I'm building your website now. Based on your answers, I'm creating:\n\n• Hero section with your brand story\n• About section\n• Services/Products showcase\n• Contact form\n• Footer with social links\n\nThis will be ready in a moment! 🌐`,
          `Your website is ready! Preview it in the panel on the right. You can:\n• View full preview\n• Download as HTML/CSS\n• Get hosting recommendations\n\nWant me to make any changes? 🌐`,
        ],
        social: [
          `Based on your goals, here's your Instagram strategy:\n\n**Optimal Posting Times:**\n• 9 AM - 11 AM (morning scroll)\n• 7 PM - 9 PM (evening relax)\n• 12 PM - 1 PM (lunch break)\n\n**Content Mix:**\n• 40% Value/educational\n• 30% Behind-the-scenes\n• 20% Engagement (polls, Q&A)\n• 10% Sales/promotional\n\nI'll generate your 30-day calendar next! 📸`,
          `Your 30-day content calendar is ready! Here's a preview:\n\n**Week 1:**\n• Day 1: Brand story post\n• Day 2: Value content\n• Day 3: Engagement post (poll)\n• Day 4: Behind-the-scenes\n• Day 5: Educational post\n• Day 6: User engagement\n• Day 7: Product/service spotlight\n\nWant me to generate actual caption templates? 📸`,
        ],
        finance: [
          `Smart questions! Here's my analysis:\n\n**Product Pricing Strategy:**\n• Cost + 50% margin = Wholesale price\n• Cost + 100% margin = Retail price\n• Consider: materials, labor, shipping, platform fees\n\n**Loan Options for Your Budget:**\n1. **SBA Loan** — Government-backed, 7(a) program up to $5M, ~6-7% rate\n2. **Kiva Crowdfunding** — 0% interest, up to $50K from community\n3. **Personal Business Loan** — Online lenders like LendingClub, up to $300K\n4. **Credit Card** — Quick but expensive, use as last resort\n\nWhich interests you? 💰`,
          `Here's your personalized financial plan:\n\n**Startup Costs Estimate:** $${(parseInt(clientData.budget.replace(/[^0-9]/g, '')) || 5000).toLocaleString()}\n\n**Recommended Products:**\n1. Core product line: 3-5 items\n2. Entry price point: $${Math.round((parseInt(clientData.budget.replace(/[^0-9]/g, '')) || 5000) * 0.1)}\n3. Premium option: $${Math.round((parseInt(clientData.budget.replace(/[^0-9]/g, '')) || 5000) * 0.3)}\n\n**Profit Margins:** Target 40-60% for sustainable growth\n\nNeed a detailed calculator? 💰`,
        ],
        business: [
          `Your business plan is coming together! Based on your vision:\n\n**90-Day Launch Roadmap:**\n\n*Week 1-2: Foundation*\n• Finalize brand identity\n• Set up business entity (LLC recommended)\n• Open business bank account\n\n*Week 3-4: Build*\n• Complete website\n• Set up social accounts\n• Create first products/services\n\n*Week 5-8: Test*\n• Soft launch to friends/family\n• Gather feedback\n• Iterate and improve\n\n*Week 9-12: Launch*\n• Full marketing push\n• PR outreach\n• Celebrate! 🎉\n\nWant me to create a detailed PDF plan? 📋`,
        ],
      }

      const agentResponses = responses[agent.id] || ['Great! Tell me more about that.']
      const nextResponse = agentResponses[Math.floor(Math.random() * agentResponses.length)]

      setMessages(prev => [...prev, { role: 'agent', content: nextResponse }])
      setIsTyping(false)

      // If this seems like a final response, mark step complete
      if (nextResponse.includes('ready') || nextResponse.includes('Ready')) {
        // Could trigger step completion here
      }
    }, 1500)
  }

  return (
    <div className="bg-surface border border-border rounded-2xl overflow-hidden">
      {/* Agent Header */}
      <div className="px-6 py-4 border-b border-border bg-gradient-to-r from-primary/10 to-transparent">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-2xl">
            {agent.icon}
          </div>
          <div>
            <h2 className="font-bold">{agent.name} Agent</h2>
            <p className="text-sm text-zinc-400">
              {agent.id === 'brand' && 'Creating your brand identity'}
              {agent.id === 'website' && 'Building your website'}
              {agent.id === 'social' && 'Crafting your social strategy'}
              {agent.id === 'finance' && 'Planning your finances'}
              {agent.id === 'business' && 'Creating your business plan'}
            </p>
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="h-96 overflow-y-auto p-6 space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div 
              className={`max-w-[85%] rounded-2xl px-5 py-3 ${
                msg.role === 'user' 
                  ? 'bg-primary text-white rounded-br-md' 
                  : 'bg-background border border-border text-white rounded-bl-md'
              }`}
            >
              <p className="whitespace-pre-wrap text-sm leading-relaxed">{msg.content}</p>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-background border border-border rounded-2xl rounded-bl-md px-5 py-3">
              <div className="flex gap-1">
                <span className="typing-dot w-2 h-2 rounded-full bg-zinc-400" />
                <span className="typing-dot w-2 h-2 rounded-full bg-zinc-400" />
                <span className="typing-dot w-2 h-2 rounded-full bg-zinc-400" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-4 border-t border-border">
        <div className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your message..."
            className="flex-1 px-4 py-3 bg-background border border-border rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-primary transition-colors"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim()}
            className="px-6 py-3 bg-primary rounded-xl font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Send
          </button>
        </div>

        {/* Quick Replies */}
        <div className="flex flex-wrap gap-2 mt-3">
          {['Tell me more', 'That sounds great', 'Show me options', 'Continue'].map((reply) => (
            <button
              key={reply}
              onClick={() => setInput(reply)}
              className="px-3 py-1 text-xs bg-border text-zinc-400 rounded-full hover:bg-primary/20 hover:text-primary transition-colors"
            >
              {reply}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
