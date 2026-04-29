// Business Agent - Full business plan, growth strategy, next steps

export interface BusinessData {
  timeline: string
  challenges: string[]
  supportNeeds: string[]
  businessPlan: string
  ninetyDayPlan: Milestone[]
  resources: Resource[]
}

export interface Milestone {
  week: string
  title: string
  tasks: string[]
  completed: boolean
}

export interface Resource {
  category: string
  items: { name: string; url: string; description: string }[]
}

export function generateBusinessPlan(
  brandName: string,
  businessType: string,
  vision: string,
  budget: string,
  goals: string[]
): string {
  return `
# ${brandName} Business Plan

## Executive Summary
${brandName} is a ${businessType.toLowerCase()} business founded in 2024 with the mission to ${vision}.

**Target Market:** [Define your ideal customer based on your goals: ${goals.join(', ')}]

**Unique Value Proposition:** [What makes your brand different from competitors]

---

## Business Model

### Products/Services
• Core Product Line: 3-5 initial offerings
• Price Range: Budget-friendly to premium
• Revenue Model: Direct-to-consumer sales

### Revenue Streams
1. Product Sales (Primary)
2. Future: Wholesale/B2B
3. Future: Licensing

---

## Market Analysis

### Industry Overview
The ${businessType.toLowerCase()} industry is growing [X]% annually, driven by consumer demand for [key trend].

### Target Customer
• Age: 25-45
• Income: Middle to upper-middle class
• Values: Quality, sustainability, uniqueness
• Buying behavior: Research-driven, brand-conscious

### Competitive Landscape
• Direct competitors: [2-3 similar brands]
• Indirect competitors: [Alternative solutions]
• Differentiation: [Your unique angle]

---

## Marketing Strategy

### Channels
1. Instagram (Primary social channel)
2. Website (Sales and information)
3. Email marketing (Retention)
4. Influencer partnerships (Growth)

### Content Strategy
• 40% Educational/Value
• 30% Community engagement
• 20% Entertainment
• 10% Sales

### Launch Plan
• Month 1: Soft launch to network
• Month 2: Social media ramp-up
• Month 3: Paid advertising
• Month 6: Influencer campaign

---

## Financial Projections

### Startup Costs
Based on budget of ${budget}:
• Initial inventory: [X]% of budget
• Marketing: [X]% of budget
• Operations: [X]% of budget

### Revenue Goals
• Month 3: $1,000
• Month 6: $5,000
• Month 12: $15,000

### Profit Margins
• Target: 40-60%
• Industry average: 35-50%

---

## Operations

### Legal Structure
Recommended: [LLC / Sole Proprietorship / Corporation]

### Tools & Systems
• Accounting: [Tool]
• Inventory: [Tool]
• Social: [Tool]
• Customer Service: [Tool]

---

## Risk Analysis

### Key Risks
1. Cash flow management
2. Market competition
3. Supplier reliability
4. Marketing effectiveness

### Mitigation Strategies
• Maintain 3 months operating expenses
• Build community before launch
• Diversify suppliers
• Track metrics weekly

---

## 90-Day Action Plan

See detailed timeline below.

---

## Next Steps

1. ☐ Finalize brand identity
2. ☐ Register business entity
3. ☐ Open business bank account
4. ☐ Set up accounting system
5. ☐ Source first products
6. ☐ Build website
7. ☐ Set up social accounts
8. ☐ Launch to network
9. ☐ Gather feedback
10. ☐ Iterate and improve
11. ☐ Plan full launch
12. ☐ Track and optimize
`.trim()
}

export function generateNinetyDayPlan(
  brandName: string,
  timeline: string,
  challenges: string[]
): Milestone[] {
  return [
    {
      week: 'Week 1-2',
      title: 'Foundation',
      tasks: [
        'Finalize brand name and logo',
        'Register business entity (LLC recommended)',
        'Open business bank account',
        'Set up business email',
        'Create accounts on all social platforms',
      ],
      completed: false,
    },
    {
      week: 'Week 3-4',
      title: 'Build Phase',
      tasks: [
        'Complete website (use pre-generated code)',
        'Set up payment processing',
        'Create first products/inventory',
        'Write bio and profile content',
        'Design first 9 posts for Instagram grid',
      ],
      completed: false,
    },
    {
      week: 'Week 5-6',
      title: 'Soft Launch',
      tasks: [
        'Share with friends and family',
        'Gather initial feedback',
        'Make first sales (even if small)',
        'Test packaging and shipping',
        'Refine messaging based on feedback',
      ],
      completed: false,
    },
    {
      week: 'Week 7-8',
      title: 'Content & Community',
      tasks: [
        'Post consistently (daily or 4x/week)',
        'Engage with similar accounts',
        'Start email list (collect emails)',
        'Create first blog/content post',
        'Engage in DMs with potential customers',
      ],
      completed: false,
    },
    {
      week: 'Week 9-10',
      title: 'Optimize',
      tasks: [
        'Review analytics (what works)',
        'Double down on winning content',
        'Try first paid ad ($50-100 test)',
        'Reach out to potential collaborators',
        'Consider micro-influencer partnership',
      ],
      completed: false,
    },
    {
      week: 'Week 11-12',
      title: 'Full Launch',
      tasks: [
        'Plan launch event/promotion',
        'Announce to email list',
        'Post launch content series',
        'Celebrate first customers publicly',
        'Review and plan next quarter',
      ],
      completed: false,
    },
  ]
}

export function getBusinessResources(): Resource[] {
  return [
    {
      category: 'Legal & Registration',
      items: [
        { name: 'LegalZoom', url: 'https://legalzoom.com', description: 'Business registration, LLC formation' },
        { name: 'IRS Small Business', url: 'https://irs.gov/businesses/small-businesses', description: 'EIN, tax requirements' },
        { name: 'SCORE', url: 'https://score.org', description: 'Free business mentorship' },
      ],
    },
    {
      category: 'Banking & Finance',
      items: [
        { name: 'Mercury', url: 'https://mercury.com', description: 'Free business banking' },
        { name: 'Found', url: 'https://found.com', description: 'Banking for entrepreneurs' },
        { name: 'Square', url: 'https://squareup.com', description: 'Payment processing' },
      ],
    },
    {
      category: 'Marketing & Social',
      items: [
        { name: 'Canva', url: 'https://canva.com', description: 'Free design tool' },
        { name: 'Later', url: 'https://later.com', description: 'Instagram scheduling' },
        { name: 'ConvertKit', url: 'https://convertkit.com', description: 'Email marketing' },
      ],
    },
    {
      category: 'Learning & Growth',
      items: [
        { name: 'HubSpot Academy', url: 'https://academy.hubspot.com', description: 'Free marketing courses' },
        { name: 'Shopify Compass', url: 'https://shopify.com/blog', description: 'E-commerce education' },
        { name: 'Gary Vaynerchuk', url: 'https://garyvaynerchuk.com', description: 'Entrepreneur mindset' },
      ],
    },
  ]
}

export function getChecklistTemplate(): string[] {
  return [
    'Register business name',
    'Form LLC or legal entity',
    'Get EIN from IRS',
    'Open business bank account',
    'Set up business credit card',
    'Install accounting software',
    'Design logo and brand assets',
    'Build website',
    'Set up email address',
    'Create social media accounts',
    'Write brand story',
    'Define first products/services',
    'Source suppliers or vendors',
    'Create packaging design',
    'Set pricing strategy',
    'Plan launch strategy',
    'Build initial following',
    'Launch to network',
    'Gather feedback',
    'Iterate and improve',
  ]
}