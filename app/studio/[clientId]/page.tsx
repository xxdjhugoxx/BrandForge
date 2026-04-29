// app/studio/[clientId]/page.tsx
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { AgentChat } from '@/components/AgentChat'
import { LogoDisplay } from '@/components/LogoDisplay'
import { WebsiteDisplay } from '@/components/WebsiteDisplay'

interface ClientData {
  name: string
  email: string
  businessType: string
  budget: string
  vision: string
  createdAt: string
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
      const parsedData = JSON.parse(data)
      // Ensure agent data structures exist
      if (!parsedData.agents) {
        parsedData.agents = {
          brand: { complete: false, data: {} },
          website: { complete: false, data: {} },
          social: { complete: false, data: {} },
          finance: { complete: false, data: {} },
          business: { complete: false, data: {} },
        }
      }
      setClient(parsedData)
      setActiveStep(parsedData.step || 0)
    }
  }, [params.clientId])

  useEffect(() => {
    if (client) {
      localStorage.setItem(`brandforge_${params.clientId}`, JSON.stringify(client))
    }
  }, [client, params.clientId])

  const handleAgentComplete = (agentId: string, data: any) => {
    if (client) {
      const updatedClient = {
        ...client,
        agents: {
          ...client.agents,
          [agentId]: { complete: true, data: data },
        },
        step: client.step + 1 >= STEPS.length ? STEPS.length - 1 : client.step + 1, // Advance step
      }
      setClient(updatedClient)
      // Automatically advance to the next step if not already at the last step
      if (activeStep < STEPS.length - 1) {
        setActiveStep(activeStep + 1)
      }
    }
  }

  const handleUpdateClientData = (newData: Partial<ClientData>) => {
    if (client) {
      setClient(prevClient => ({
        ...prevClient!,
        ...newData,
        agents: { ...prevClient!.agents, ...newData.agents },
      }))
    }
  }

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

  const currentStepInfo = STEPS[activeStep]
  const progress = ((activeStep + 1) / STEPS.length) * 100
  const brandData = client.agents.brand.data
  const websiteData = client.agents.website.data
  const socialData = client.agents.social.data
  const financeData = client.agents.finance.data
  const businessData = client.agents.business.data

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
              Step {activeStep + 1} of {STEPS.length}: {currentStepInfo.name} Agent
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
                    : client.agents[step.id as keyof typeof client.agents].complete
                    ? 'bg-emerald-500/20 text-emerald-400'
                    : 'bg-border text-zinc-400'
                }`}
              >
                <span>{step.icon}</span>
                {client.agents[step.id as keyof typeof client.agents].complete && <span>✓</span>}
                {step.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Agent Workspace */}
          <div className="lg:col-span-2 h-[calc(100vh-280px)]">
            <AgentChat 
              agentId={currentStepInfo.id as any}
              clientData={client}
              onAgentComplete={handleAgentComplete}
              onUpdateClientData={handleUpdateClientData}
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
              <div className="space-y-4">
                {brandData?.logoVariants && <LogoDisplay logos={brandData.logoVariants} brandName={brandData.selectedName || client.businessType} />}
                {websiteData?.htmlCode && <WebsiteDisplay htmlCode={websiteData.htmlCode} brandName={brandData.selectedName || client.businessType} recommendations={websiteData.recommendations} />}
                {socialData?.calendar30Days && (
                  <div>
                    <h4 className="font-bold mb-2">Social Strategy</h4>
                    <a
                      href={`data:text/plain;base64,${btoa(socialData.strategy)}`}
                      download={`${brandData.selectedName || 'social'}-strategy.md`}
                      className="block w-full px-4 py-3 bg-background border border-border rounded-xl text-left text-sm hover:border-primary transition-colors mb-2"
                    >
                      Download Strategy (.md)
                    </a>
                    <a
                      href={`data:text/plain;base64,${btoa(JSON.stringify(socialData.calendar30Days, null, 2))}`}
                      download={`${brandData.selectedName || 'social'}-calendar.json`}
                      className="block w-full px-4 py-3 bg-background border border-border rounded-xl text-left text-sm hover:border-primary transition-colors mb-2"
                    >
                      Download Calendar (.json)
                    </a>
                  </div>
                )}
                 {financeData?.products && (
                  <div>
                    <h4 className="font-bold mb-2">Finance Plan</h4>
                    <a
                      href={`data:text/plain;base64,${btoa(JSON.stringify(financeData.products, null, 2))}`}
                      download={`${brandData.selectedName || 'finance'}-products.json`}
                      className="block w-full px-4 py-3 bg-background border border-border rounded-xl text-left text-sm hover:border-primary transition-colors mb-2"
                    >
                      Download Product Ideas (.json)
                    </a>
                    <a
                      href={`data:text/plain;base64,${btoa(JSON.stringify(financeData.loans, null, 2))}`}
                      download={`${brandData.selectedName || 'finance'}-loans.json`}
                      className="block w-full px-4 py-3 bg-background border border-border rounded-xl text-left text-sm hover:border-primary transition-colors mb-2"
                    >
                      Download Loan Options (.json)
                    </a>
                  </div>
                )}
                {businessData?.businessPlan && (
                  <div>
                    <h4 className="font-bold mb-2">Business Plan</h4>
                    <a
                      href={`data:text/plain;base64,${btoa(businessData.businessPlan)}`}
                      download={`${brandData.selectedName || 'business'}-plan.md`}
                      className="block w-full px-4 py-3 bg-background border border-border rounded-xl text-left text-sm hover:border-primary transition-colors mb-2"
                    >
                      Download Business Plan (.md)
                    </a>
                    <a
                      href={`data:text/plain;base64,${btoa(JSON.stringify(businessData.ninetyDayPlan, null, 2))}`}
                      download={`${brandData.selectedName || 'business'}-90-day-plan.json`}
                      className="block w-full px-4 py-3 bg-background border border-border rounded-xl text-left text-sm hover:border-primary transition-colors mb-2"
                    >
                      Download 90-Day Plan (.json)
                    </a>
                    <a
                      href={`data:text/plain;base64,${btoa(JSON.stringify(businessData.resources, null, 2))}`}
                      download={`${brandData.selectedName || 'business'}-resources.json`}
                      className="block w-full px-4 py-3 bg-background border border-border rounded-xl text-left text-sm hover:border-primary transition-colors mb-2"
                    >
                      Download Resources (.json)
                    </a>
                  </div>
                )}
                {!brandData?.logoVariants && !websiteData?.htmlCode && !socialData?.calendar30Days && !financeData?.products && !businessData?.businessPlan && (
                  <p className="text-zinc-500 text-sm">Complete each agent step to generate assets...</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
