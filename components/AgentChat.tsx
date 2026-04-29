// components/AgentChat.tsx
'use client'

import { useState, useEffect, useRef } from 'react'
import { animate, motion } from 'framer-motion'
import { generateBrandNames, generateLogoSvg, generateLogoPackage, BrandData } from '@/lib/agents/brand'
import { generateWebsiteHtml, getWebsiteRecommendations, WebsiteData } from '@/lib/agents/website'
import { generateContentCalendar, generateCaptionTemplates, generateHashtagStrategy, getInstagramStrategy, SocialData } from '@/lib/agents/social'
import { getLoanOptions, generateProductIdeas, calculateProfitMargin, calculateStartupCosts, FinanceData } from '@/lib/agents/finance'
import { generateBusinessPlan, generateNinetyDayPlan, getBusinessResources, getChecklistTemplate, BusinessData } from '@/lib/agents/business'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

interface Message {
  role: 'agent' | 'user'
  content: string
  isGenerating?: boolean
  data?: any // For structured data outputs like logos or website HTML
}

interface ClientData {
  name: string
  email: string
  businessType: string
  budget: string
  vision: string
  step: number
  agents: {
    brand: { complete: boolean; data: BrandData }
    website: { complete: boolean; data: WebsiteData }
    social: { complete: boolean; data: SocialData }
    finance: { complete: boolean; data: FinanceData }
    business: { complete: boolean; data: BusinessData }
  }
}

interface AgentChatProps {
  agentId: 'brand' | 'website' | 'social' | 'finance' | 'business'
  clientData: ClientData
  onAgentComplete: (agentId: string, data: any) => void
  onUpdateClientData: (newData: Partial<ClientData>) => void
}

const AGENT_GREETINGS: Record<string, (client: ClientData) => string> = {
  brand: (client) => `Hi ${client.name}! 👋 I'm the **Brand Agent**. My job is to help you discover the perfect brand name and create a logo you'll love.

Based on what you told me, you're starting a **${client.businessType}** business with a budget of **${client.budget}**.

Your vision: *"${client.vision}"*

To get started, I have a few quick questions:
1. **Style vibe** — Do you prefer minimal/modern, bold/playful, luxury/premium, or edgy/street?
2. **Target audience** — Who is your ideal customer? (age, lifestyle, values)
3. **Color preferences** — Any colors you DEFINITELY want or want to avoid?

Take your time — the more detail, the better your brand will be! 🎨`,
  website: (client) => `Hey ${client.name}! 👋 I'm the **Website Agent**. I'll build your brand's website based on the identity we created.

Let me ask a few questions to make this perfect:
1. **Website type** — Do you want a landing page (single page), full website (multiple pages), or online store?
2. **Key features** — Contact form, email signup, product gallery, booking system?
3. **Must-have pages** — About, Services, Portfolio, Testimonials?

Once you answer, I'll build your complete website that you can preview and download! 🌐`,
  social: (client) => `Hey ${client.name}! 📸 I'm the **Social Agent**. I'll create your Instagram strategy and content calendar.

Let's figure out your social presence:
1. **Instagram goals** — Brand awareness, drive sales, build community, or all three?
2. **Posting frequency** — Daily, 3-5x per week, or weekly?
3. **Content types** — Photos, videos, reels, Stories, or mix of everything?

I'll give you a 30-day content calendar, caption templates, and hashtag strategy!`,
  finance: (client) => `Hey ${client.name}! 💰 I'm the **Finance Agent**. I'll help you figure out product pricing, find funding options, and plan your business finances.

Let's get smart about money:
1. **Initial investment** — How much can you comfortably invest right now?
2. **Product type** — Are you selling products (physical/digital) or services?
3. **Goal** — First $1K, $10K, or full-time income?

I'll create a pricing strategy, profit margin calculator, and loan/funding recommendations!`,
  business: (client) => `Hey ${client.name}! 📋 I'm the **Business Agent**. I'll create your complete business plan and roadmap.

This is where everything comes together:
1. **Timeline** — When do you want to launch?
2. **Challenges** — Any concerns or obstacles you're worried about?
3. **Support** — Do you need help with legal, accounting, or marketing?

I'll create a full business plan, 90-day action plan, and milestone tracker!`,
}

export function AgentChat({ agentId, clientData, onAgentComplete, onUpdateClientData }: AgentChatProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const chatEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Initialize with agent greeting if no messages yet for this agent
    if (messages.length === 0 || messages[0].role !== 'agent') {
      setMessages([{ role: 'agent', content: AGENT_GREETINGS[agentId](clientData) }])
    }
  }, [agentId, clientData, messages.length])

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleAgentResponse = async (userMessage: string) => {
    setIsTyping(true)
    let agentResponse: Message = { role: 'agent', content: 'Processing your request...' }
    let complete = false
    let newAgentData = { ...clientData.agents[agentId].data }

    try {
      switch (agentId) {
        case 'brand': {
          if (!newAgentData.style) {
            newAgentData.style = userMessage.toLowerCase().split('/')[0].trim()
            agentResponse.content = `Got it, a **${newAgentData.style}** style. Now, tell me about your **target audience** (age, lifestyle, values).`
          } else if (!newAgentData.targetAudience) {
            newAgentData.targetAudience = userMessage
            agentResponse.content = `Understood. Finally, do you have any specific **color preferences** you DEFINITELY want or want to avoid?`
          } else if (!newAgentData.colorPreferences.length) {
            newAgentData.colorPreferences = userMessage.split(',').map(c => c.trim())
            agentResponse.content = `Perfect! Now, let's generate some brand names based on your input. Give me a moment...`
            agentResponse.isGenerating = true
            const names = generateBrandNames(clientData.businessType, clientData.vision, newAgentData.style, 5)
            newAgentData.names = names
            agentResponse.content = `Here are 5 brand name options:\n${names.map((name, i) => `${i + 1}. **${name}**`).join('\n')}\n\nWhich one resonates with you? Or should I generate 5 more? 🎨`
          } else if (!newAgentData.selectedName) {
            const selected = newAgentData.names?.find(name => userMessage.includes(name)) || userMessage
            newAgentData.selectedName = selected
            agentResponse.content = `Excellent choice! **${selected}** it is. Now, let's create your logo. I'm generating SVG options based on your brand name and style preferences.`
            agentResponse.isGenerating = true
            const logoSvg = generateLogoSvg(selected, newAgentData.style)
            newAgentData.logoSvg = logoSvg
            newAgentData.logoVariants = [
              { name: 'Primary Logo', svg: logoSvg },
              { name: 'Icon Only', svg: generateLogoPackage(selected, newAgentData.style).iconOnly },
              { name: 'Black & White', svg: generateLogoPackage(selected, newAgentData.style).blackWhite },
              { name: 'Social Media', svg: generateLogoPackage(selected, newAgentData.style).socialMedia },
            ]
            agentResponse.content = `Your logo package is ready! It includes:\n• Primary logo (full color)\n• Icon only version\n• Black & white version\n• Social media avatar\n\nI've added these to your generated assets. You can download them anytime. Congrats on your brand identity! 🎉`
            agentResponse.data = newAgentData.logoVariants
            complete = true
          }
          break
        }
        case 'website': {
          if (!newAgentData.type) {
            newAgentData.type = userMessage.toLowerCase().includes('landing') ? 'landing' : userMessage.toLowerCase().includes('store') ? 'store' : 'full'
            agentResponse.content = `Understood, a **${newAgentData.type}** website. What **key features** do you need? (e.g., contact form, email signup, product gallery)`
          } else if (!newAgentData.features?.length) {
            newAgentData.features = userMessage.split(',').map(f => f.trim())
            agentResponse.content = `Great! What should be the **main message for your hero section** (1-2 sentences about your brand)?`
          } else if (!newAgentData.heroContent) {
            newAgentData.heroContent = userMessage
            agentResponse.content = `And how would you describe your brand in a **few sentences for the "About Us" section**?`
          } else if (!newAgentData.aboutContent) {
            newAgentData.aboutContent = userMessage
            agentResponse.content = `Perfect! I'm now building your website based on your brand identity and preferences. This might take a moment...`
            agentResponse.isGenerating = true
            const brandAgentData = clientData.agents.brand.data
            const htmlCode = generateWebsiteHtml(
              brandAgentData.selectedName || clientData.businessType,
              '#8B5CF6', // primaryColor from SPEC
              '#06B6D4', // secondaryColor from SPEC
              newAgentData.type,
              newAgentData.heroContent,
              newAgentData.aboutContent
            )
            newAgentData.htmlCode = htmlCode
            agentResponse.content = `Your website is ready! You can preview it now and download the HTML/CSS code. Would you like me to make any changes or suggest hosting options? 🌐`
            agentResponse.data = { htmlCode: htmlCode, recommendations: getWebsiteRecommendations(clientData.budget) }
            complete = true
          }
          break
        }
        case 'social': {
          if (!newAgentData.goals?.length) {
            newAgentData.goals = userMessage.split(',').map(g => g.trim())
            agentResponse.content = `Okay, **${newAgentData.goals.join(', ')}** it is. What's your ideal **posting frequency**? (Daily, 3-5x per week, or Weekly)`
          } else if (!newAgentData.postingFrequency) {
            newAgentData.postingFrequency = userMessage
            agentResponse.content = `Got it. What **types of content** do you plan to share? (Photos, videos, reels, Stories, or mix of everything)`
          } else if (!newAgentData.contentTypes?.length) {
            newAgentData.contentTypes = userMessage.split(',').map(t => t.trim())
            agentResponse.content = `Excellent! I'm now crafting your Instagram strategy and a 30-day content calendar.`
            agentResponse.isGenerating = true
            newAgentData.strategy = getInstagramStrategy(newAgentData.goals)
            newAgentData.calendar30Days = generateContentCalendar(newAgentData.goals, newAgentData.postingFrequency, newAgentData.contentTypes)
            newAgentData.captions = generateCaptionTemplates(clientData.agents.brand.data.selectedName || clientData.businessType, clientData.businessType)
            newAgentData.hashtags = generateHashtagStrategy(clientData.businessType).primary
            agentResponse.content = `Your Instagram strategy and 30-day content calendar are ready! I've also generated sample captions and hashtags. You can find these in your assets section. Anything else I can help with for social media? 📸`
            agentResponse.data = {
              strategy: newAgentData.strategy,
              calendar: newAgentData.calendar30Days,
              captions: newAgentData.captions,
              hashtags: newAgentData.hashtags,
            }
            complete = true
          }
          break
        }
        case 'finance': {
          if (!newAgentData.initialInvestment) {
            newAgentData.initialInvestment = parseInt(userMessage.replace(/[^0-9]/g, ''))
            agentResponse.content = `Got it, an initial investment of **$${newAgentData.initialInvestment.toLocaleString()}**. What **type of product** are you selling? (physical / digital / service)`
          } else if (!newAgentData.productType) {
            newAgentData.productType = userMessage.toLowerCase().includes('physical') ? 'physical' : userMessage.toLowerCase().includes('digital') ? 'digital' : 'service'
            agentResponse.content = `Understood. What's your main financial **goal**? (e.g., First $1K, $10K, full-time income)`
          } else if (!newAgentData.goal) {
            newAgentData.goal = userMessage
            agentResponse.content = `Excellent! I'm now generating product ideas, pricing strategies, and loan recommendations based on your input.`
            agentResponse.isGenerating = true
            newAgentData.products = generateProductIdeas(clientData.businessType, clientData.budget, clientData.vision)
            newAgentData.loans = getLoanOptions(clientData.budget)
            newAgentData.profitMargins = newAgentData.products.map(p => ({
              product: p.name,
              cost: p.estimatedCost,
              price: p.suggestedPrice,
              margin: calculateProfitMargin(p.estimatedCost, p.suggestedPrice).marginPercent,
            }))
            agentResponse.content = `Your financial plan is ready! I've generated product ideas, pricing suggestions, and loan options. Check your assets for details. What would you like to explore next? 💰`
            agentResponse.data = {
              products: newAgentData.products,
              loans: newAgentData.loans,
              profitMargins: newAgentData.profitMargins,
            }
            complete = true
          }
          break
        }
        case 'business': {
          if (!newAgentData.timeline) {
            newAgentData.timeline = userMessage
            agentResponse.content = `Understood, a launch timeline of **${newAgentData.timeline}**. What **challenges or obstacles** are you worried about?`
          } else if (!newAgentData.challenges?.length) {
            newAgentData.challenges = userMessage.split(',').map(c => c.trim())
            agentResponse.content = `Got it. Do you need help with **legal, accounting, or marketing support**?`
          } else if (!newAgentData.supportNeeds?.length) {
            newAgentData.supportNeeds = userMessage.split(',').map(s => s.trim())
            agentResponse.content = `Perfect! I'm now compiling your complete business plan and roadmap.`
            agentResponse.isGenerating = true
            newAgentData.businessPlan = generateBusinessPlan(
              clientData.agents.brand.data.selectedName || clientData.businessType,
              clientData.businessType,
              clientData.vision,
              clientData.budget,
              clientData.agents.social.data.goals || []
            )
            newAgentData.ninetyDayPlan = generateNinetyDayPlan(
              clientData.agents.brand.data.selectedName || clientData.businessType,
              newAgentData.timeline,
              newAgentData.challenges
            )
            newAgentData.resources = getBusinessResources()
            agentResponse.content = `Your comprehensive business plan is complete! It includes a detailed plan, a 90-day action roadmap, and a list of valuable resources. You can download the PDF from your assets. Congratulations on building your business plan! 📋`
            agentResponse.data = {
              businessPlan: newAgentData.businessPlan,
              ninetyDayPlan: newAgentData.ninetyDayPlan,
              resources: newAgentData.resources,
              checklist: getChecklistTemplate(),
            }
            complete = true
          }
          break
        }
      }

      setMessages((prev) => [...prev, agentResponse])
      onUpdateClientData({
        agents: {
          ...clientData.agents,
          [agentId]: { ...clientData.agents[agentId], data: newAgentData, complete: complete },
        },
      })

      if (complete) {
        onAgentComplete(agentId, newAgentData)
      }
    } catch (error) {
      console.error(`Error in ${agentId} agent response:`, error)
      setMessages((prev) => [
        ...prev,
        {
          role: 'agent',
          content: 'Oops! Something went wrong while processing your request. Please try again or rephrase.',
        },
      ])
    } finally {
      setIsTyping(false)
    }
  }

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage = input
    setInput('')
    setMessages((prev) => [...prev, { role: 'user', content: userMessage }])
    await handleAgentResponse(userMessage)
  }

  const quickReplies: Record<string, string[]> = {
    brand: ['Minimal/Modern', 'Bold/Playful', 'Luxury/Premium', 'Edgy/Street'],
    website: ['Landing Page', 'Full Website', 'Online Store', 'Contact Form', 'Product Gallery'],
    social: ['Brand Awareness', 'Drive Sales', 'Build Community', 'Daily', '3-5x per week', 'Photos', 'Reels'],
    finance: ['First $1K', '$10K', 'Full-time income', 'Physical Products', 'Digital Products', 'Services'],
    business: ['3 Months', '6 Months', '1 Year', 'Cash Flow', 'Marketing', 'Legal Support', 'Accounting Support'],
  }

  return (
    <div className="bg-surface border border-border rounded-2xl overflow-hidden h-full flex flex-col">
      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className={clsx('flex', {
            'justify-end': msg.role === 'user',
            'justify-start': msg.role === 'agent',
          })}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className={clsx('max-w-[85%] rounded-2xl px-5 py-3 text-sm leading-relaxed whitespace-pre-wrap', {
                'bg-primary text-white rounded-br-md': msg.role === 'user',
                'bg-background border border-border text-white rounded-bl-md': msg.role === 'agent',
              })}
            >
              <MarkdownRenderer content={msg.content} />
              {msg.data && agentId === 'brand' && (
                <div className="grid grid-cols-2 gap-4 mt-4">
                  {msg.data.map((logo: any, idx: number) => (
                    <div key={idx} className="bg-background border border-border rounded-lg p-2 flex flex-col items-center">
                      <div dangerouslySetInnerHTML={{ __html: logo.svg }} className="w-24 h-24 mb-2" />
                      <span className="text-xs text-zinc-400">{logo.name}</span>
                      <a href={`data:image/svg+xml;base64,${btoa(logo.svg)}`} download={`${clientData.agents.brand.data.selectedName || 'logo'}-${logo.name}.svg`} className="mt-2 text-primary text-xs hover:underline">Download</a>
                    </div>
                  ))}
                </div>
              )}
              {msg.data && agentId === 'website' && msg.data.htmlCode && (
                <div className="mt-4">
                  <h4 className="font-bold mb-2">Website Preview:</h4>
                  <div className="w-full h-64 bg-background border border-border rounded-lg overflow-hidden relative">
                    <iframe srcDoc={msg.data.htmlCode} className="w-full h-full border-none"></iframe>
                    <a
                      href={`data:text/html;base64,${btoa(msg.data.htmlCode)}`}
                      download={`${clientData.agents.brand.data.selectedName || 'website'}.html`}
                      className="absolute bottom-2 right-2 px-3 py-1 bg-primary text-white text-xs rounded-md hover:bg-primary/90"
                    >
                      Download HTML
                    </a>
                  </div>
                  <h4 className="font-bold mt-4 mb-2">Hosting Recommendations:</h4>
                  <ul className="list-disc list-inside text-sm text-zinc-300">
                    {msg.data.recommendations.map((rec: any, idx: number) => (
                      <li key={idx}><strong>{rec.hosting}:</strong> {rec.price} - {rec.features}</li>
                    ))}
                  </ul>
                </div>
              )}
              {msg.data && agentId === 'social' && msg.data.calendar && (
                <div className="mt-4">
                  <h4 className="font-bold mb-2">30-Day Content Calendar:</h4>
                  <div className="max-h-64 overflow-y-auto bg-background border border-border rounded-lg p-3 text-xs">
                    {msg.data.calendar.map((day: any, idx: number) => (
                      <div key={idx} className="mb-2 pb-2 border-b border-border/50 last:border-b-0">
                        <strong>Day {day.day}:</strong> {day.contentType} <br/>
                        <em>"{day.caption}"</em> <br/>
                        <span className="text-zinc-500">{day.hashtags.map((h:string) => `#${h}`).join(' ')}</span>
                      </div>
                    ))}
                  </div>
                  <h4 className="font-bold mt-4 mb-2">Sample Captions:</h4>
                  <ul className="list-disc list-inside text-sm text-zinc-300 max-h-32 overflow-y-auto bg-background border border-border rounded-lg p-3">
                    {msg.data.captions.map((cap: string, idx: number) => (
                      <li key={idx}>"{cap}"</li>
                    ))}
                  </ul>
                  <h4 className="font-bold mt-4 mb-2">Hashtag Strategy:</h4>
                  <p className="text-sm text-zinc-300">{msg.data.hashtags.map((h:string) => `#${h}`).join(' ')}</p>
                  <pre className="mt-2 p-2 bg-background border border-border rounded-lg text-xs overflow-x-auto whitespace-pre-wrap">{msg.data.strategy}</pre>
                </div>
              )}
              {msg.data && agentId === 'finance' && (
                <div className="mt-4">
                  <h4 className="font-bold mb-2">Product Ideas & Pricing:</h4>
                  <div className="max-h-64 overflow-y-auto bg-background border border-border rounded-lg p-3 text-xs">
                    {msg.data.products.map((p: any, idx: number) => (
                      <div key={idx} className="mb-2 pb-2 border-b border-border/50 last:border-b-0">
                        <strong>{p.name}:</strong> {p.description} <br/>
                        Cost: ${p.estimatedCost} | Price: ${p.suggestedPrice} | Margin: {p.targetMargin}%
                      </div>
                    ))}
                  </div>
                  <h4 className="font-bold mt-4 mb-2">Loan Options:</h4>
                  <div className="max-h-64 overflow-y-auto bg-background border border-border rounded-lg p-3 text-xs">
                    {msg.data.loans.map((l: any, idx: number) => (
                      <div key={idx} className="mb-2 pb-2 border-b border-border/50 last:border-b-0">
                        <strong>{l.name} ({l.type}):</strong> {l.amount} @ {l.interestRate} <br/>
                        Pros: {l.pros.join(', ')} | Cons: {l.cons.join(', ')}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {msg.data && agentId === 'business' && msg.data.businessPlan && (
                <div className="mt-4">
                  <h4 className="font-bold mb-2">Business Plan:</h4>
                  <pre className="max-h-64 overflow-y-auto bg-background border border-border rounded-lg p-3 text-xs whitespace-pre-wrap">{msg.data.businessPlan}</pre>
                  <h4 className="font-bold mt-4 mb-2">90-Day Action Plan:</h4>
                  <div className="max-h-64 overflow-y-auto bg-background border border-border rounded-lg p-3 text-xs">
                    {msg.data.ninetyDayPlan.map((m: any, idx: number) => (
                      <div key={idx} className="mb-2 pb-2 border-b border-border/50 last:border-b-0">
                        <strong>{m.week}: {m.title}</strong>
                        <ul className="list-disc list-inside ml-4">
                          {m.tasks.map((t: string, tidx: number) => <li key={tidx}>{t}</li>)}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <h4 className="font-bold mt-4 mb-2">Resources:</h4>
                  <div className="max-h-64 overflow-y-auto bg-background border border-border rounded-lg p-3 text-xs">
                    {msg.data.resources.map((resCat: any, idx: number) => (
                      <div key={idx} className="mb-2 pb-2 border-b border-border/50 last:border-b-0">
                        <strong>{resCat.category}:</strong>
                        <ul className="list-disc list-inside ml-4">
                          {resCat.items.map((item: any, iidx: number) => (
                            <li key={iidx}><a href={item.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{item.name}</a> - {item.description}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <a
                    href={`data:text/plain;base64,${btoa(msg.data.businessPlan)}`}
                    download={`${clientData.agents.brand.data.selectedName || 'business-plan'}.md`}
                    className="mt-4 px-4 py-2 bg-primary text-white text-sm rounded-md hover:bg-primary/90 inline-block"
                  >
                    Download Business Plan (MD)
                  </a>
                </div>
              )}
            </motion.div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-background border border-border rounded-2xl rounded-bl-md px-5 py-3">
              <div className="flex gap-1">
                <motion.span
                  className="typing-dot w-2 h-2 rounded-full bg-zinc-400"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                />
                <motion.span
                  className="typing-dot w-2 h-2 rounded-full bg-zinc-400"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                />
                <motion.span
                  className="typing-dot w-2 h-2 rounded-full bg-zinc-400"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                />
              </div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-border bg-surface">
        <div className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your message..."
            className="flex-1 px-4 py-3 bg-background border border-border rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-primary transition-colors"
            disabled={isTyping}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="px-6 py-3 bg-primary rounded-xl font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Send
          </button>
        </div>

        {/* Quick Replies */}
        <div className="flex flex-wrap gap-2 mt-3">
          {(quickReplies[agentId] || []).map((reply) => (
            <button
              key={reply}
              onClick={() => setInput(reply)}
              className="px-3 py-1 text-xs bg-border text-zinc-400 rounded-full hover:bg-primary/20 hover:text-primary transition-colors"
              disabled={isTyping}
            >
              {reply}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

// Basic Markdown Renderer for agent responses
function MarkdownRenderer({ content }: { content: string }) {
  // Simple regex-based markdown to JSX conversion.
  // This is a basic implementation and might not cover all markdown cases.
  let htmlContent = content
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold
    .replace(/\*(.*?)\*/g, '<em>$1</em>') // Italic
    .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">$1</a>') // Links
    .replace(/^- (.*$)/g, '<li>$1</li>') // List items
    .replace(/(\n|^)1\. (.*)/g, '$1<ol><li>$2</li></ol>') // Ordered list
    .replace(/(\n|^)\* (.*)/g, '$1<ul><li>$2</li></ul>') // Unordered list
    .replace(/(\n|^)### (.*)/g, '$1<h3>$2</h3>') // H3
    .replace(/(\n|^)## (.*)/g, '$1<h2>$2</h2>') // H2
    .replace(/(\n|^)# (.*)/g, '$1<h1>$2</h1>') // H1
    .replace(/(\n)/g, '<br/>') // Newlines to br

  // Clean up list issues (e.g., if multiple lists are parsed, ensure they're wrapped)
  if (htmlContent.includes('<li>') && !htmlContent.includes('<ul>') && !htmlContent.includes('<ol>')) {
    htmlContent = `<ul>${htmlContent}</ul>`;
  }

  // Sanitize the HTML before rendering to prevent XSS attacks
  // For a production app, use a dedicated library like DOMPurify
  const createMarkup = () => {
    return { __html: htmlContent };
  };

  return <div dangerouslySetInnerHTML={createMarkup()} />;
}
