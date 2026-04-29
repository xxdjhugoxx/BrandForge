// Finance Agent - Loan strategies, product pricing, profit margins

export interface FinanceData {
  initialInvestment: number
  productType: 'physical' | 'digital' | 'service'
  goal: string
  products: ProductIdea[]
  loans: LoanOption[]
  profitMargins: { product: string; cost: number; price: number; margin: number }[]
}

export interface ProductIdea {
  name: string
  description: string
  estimatedCost: number
  suggestedPrice: number
  targetMargin: number
}

export interface LoanOption {
  name: string
  type: string
  amount: string
  interestRate: string
  requirements: string[]
  pros: string[]
  cons: string[]
  applicationTips: string
}

const LOAN_OPTIONS: LoanOption[] = [
  {
    name: 'SBA 7(a) Loan',
    type: 'Government-backed',
    amount: '$5,000 - $5,000,000',
    interestRate: '6.5% - 9%',
    requirements: ['680+ credit score', '2+ years in business', 'Solid revenue', 'Business plan required'],
    pros: ['Low rates', 'Long terms (up to 25 years)', 'Government-backed'],
    cons: ['Lengthy application (30-60 days)', 'Strict requirements', 'Lots of paperwork'],
    applicationTips: 'Prepare detailed business plan and financial projections. Strong credit and cash flow are key.'
  },
  {
    name: 'Kiva Crowdfunding',
    type: 'Community lending',
    amount: '$5,000 - $50,000',
    interestRate: '0%',
    requirements: ['U.S. resident or permanent resident', 'Social media presence', 'Business plan', 'Loan description'],
    pros: ['0% interest', 'No credit check', 'Keep all money raised', 'Build community'],
    cons: ['Smaller amounts', 'Need to mobilize network', 'All-or-nothing funding'],
    applicationTips: 'Create compelling story with video. Share widely before launching. Offer unique perks.'
  },
  {
    name: 'Personal Business Loan',
    type: 'Online lenders',
    amount: '$1,000 - $300,000',
    interestRate: '6% - 36%',
    requirements: ['Good personal credit', 'Income verification', 'Business documentation'],
    pros: ['Fast approval (days)', 'Flexible amounts', 'No collateral needed'],
    cons: ['Higher rates than SBA', 'Shorter terms', 'Personal guarantee required'],
    applicationTips: 'Compare multiple lenders. Credit score 680+ gets better rates. Have tax returns ready.'
  },
  {
    name: 'Revenue-Based Financing',
    type: 'Alternative',
    amount: '$10,000 - $2,000,000',
    interestRate: '15% - 40%',
    requirements: ['Consistent monthly revenue ($10K+)', 'Processing statements', 'Business bank account'],
    pros: ['No fixed monthly payments', 'Pay back with revenue', 'Fast funding'],
    cons: ['Expensive effective rate', 'Revenue share reduces cash flow', 'Not for early stage'],
    applicationTips: 'Best for businesses with stable recurring revenue. Read the revenue share percentage carefully.'
  },
  {
    name: 'Friends & Family',
    type: 'Informal',
    amount: 'Any amount',
    interestRate: 'Negotiable (often 0%)',
    requirements: ['Clear agreement', 'Defined repayment terms'],
    pros: ['Flexible terms', 'No credit check', 'Potentially no interest'],
    cons: ['Can strain relationships', 'No legal protection', 'Complicated taxes'],
    applicationTips: 'ALWAYS put terms in writing. Treat it like a real business loan regardless of relationship.'
  },
  {
    name: 'Credit Cards',
    type: 'Short-term',
    amount: '$1,000 - $50,000',
    interestRate: '15% - 25%',
    requirements: ['Personal credit score 650+', 'Income verification'],
    pros: ['Instant access', 'Rewards/cash back', 'Builds credit'],
    cons: ['High interest', 'Easy to overspend', 'Debt trap risk'],
    applicationTips: 'Use for short-term needs only. Pay off monthly. Look for 0% APR intro offers.'
  },
]

export function getLoanOptions(budget: string, creditScore: string = 'good'): LoanOption[] {
  const budgetMap: Record<string, string> = {
    'Under $1,000': 'micro',
    '$1,000 - $5,000': 'small',
    '$5,000 - $10,000': 'medium',
    '$10,000 - $25,000': 'medium',
    '$25,000+': 'large',
  }
  
  const size = budgetMap[budget] || 'medium'
  
  return LOAN_OPTIONS.filter(loan => {
    if (size === 'micro') return loan.amount.includes('$5,000')
    if (size === 'small') return loan.amount.includes('$50,000')
    if (size === 'medium') return !loan.amount.includes('$5,000,000')
    return true
  })
}

export function generateProductIdeas(
  businessType: string,
  budget: string,
  vision: string
): ProductIdea[] {
  const budgetNum = parseInt(budget.replace(/[^0-9]/g, '')) || 5000
  
  const productTemplates: Record<string, { name: string; description: string; costRange: [number, number]; margin: number }[]> = {
    'Fashion & Apparel': [
      { name: 'Signature T-Shirt', description: 'Premium basic tee with unique graphic or embroidery', costRange: [8, 15], margin: 2.5 },
      { name: 'Limited Edition Hoodie', description: 'Premium hoodie with custom design and packaging', costRange: [25, 45], margin: 2.0 },
      { name: 'Accessories Bundle', description: 'Set of hats, bags, or accessories', costRange: [15, 30], margin: 2.2 },
    ],
    'Food & Beverage': [
      { name: 'Signature Sauce/Cream', description: 'Homemade specialty sauce, jam, or cream', costRange: [5, 12], margin: 3.0 },
      { name: 'Artisan Package', description: 'Gourmet gift box with multiple products', costRange: [20, 40], margin: 2.5 },
      { name: 'Subscription Box', description: 'Monthly delivery of products', costRange: [25, 50], margin: 2.0 },
    ],
    'Beauty & Cosmetics': [
      { name: 'Lip Balm Set', description: 'Set of 3 custom-flavored lip balms', costRange: [6, 12], margin: 3.0 },
      { name: 'Skincare Kit', description: 'Basic skincare routine set', costRange: [20, 40], margin: 2.5 },
      { name: 'Candle Collection', description: 'Scented candles with custom packaging', costRange: [15, 30], margin: 2.8 },
    ],
    'Tech & SaaS': [
      { name: 'Digital Template Pack', description: 'Notion, Canva, or design templates', costRange: [0, 10], margin: 10.0 },
      { name: 'Online Course', description: 'Educational course on a specific skill', costRange: [0, 500], margin: 5.0 },
      { name: 'SaaS Tool', description: 'Subscription-based digital tool', costRange: [0, 200], margin: 8.0 },
    ],
    'Fitness & Wellness': [
      { name: 'Workout Plan', description: 'PDF workout program with video', costRange: [0, 20], margin: 10.0 },
      { name: 'Nutrition Guide', description: 'E-book with meal plans and recipes', costRange: [0, 15], margin: 10.0 },
      { name: 'Fitness Equipment', description: 'Resistance bands, weights, or gear', costRange: [15, 35], margin: 2.0 },
    ],
    'Art & Design': [
      { name: 'Print Collection', description: 'Limited edition art prints (8x10)', costRange: [10, 25], margin: 3.0 },
      { name: 'Custom Portrait', description: 'Digital or hand-drawn portrait', costRange: [50, 150], margin: 4.0 },
      { name: 'Design Assets Bundle', description: 'Fonts, graphics, templates bundle', costRange: [20, 50], margin: 4.0 },
    ],
    'Coaching & Consulting': [
      { name: 'Strategy Session', description: '60-min 1-on-1 coaching call', costRange: [0, 50], margin: 10.0 },
      { name: 'Course Bundle', description: 'Self-paced course with templates', costRange: [50, 200], margin: 5.0 },
      { name: 'Membership Program', description: 'Monthly coaching community', costRange: [100, 300], margin: 8.0 },
    ],
    'E-commerce': [
      { name: 'Best-Seller Bundle', description: 'Top products packaged together', costRange: [30, 60], margin: 2.0 },
      { name: 'Surprise Box', description: 'Mystery curated box delivered monthly', costRange: [25, 50], margin: 2.5 },
    ],
  }
  
  const templates = productTemplates[businessType] || productTemplates['E-commerce']
  
  return templates.map(template => {
    const cost = Math.round(template.costRange[0] + Math.random() * (template.costRange[1] - template.costRange[0]))
    return {
      name: template.name,
      description: template.description,
      estimatedCost: cost,
      suggestedPrice: Math.round(cost * template.margin),
      targetMargin: Math.round((1 - 1/template.margin) * 100),
    }
  })
}

export function calculateProfitMargin(cost: number, sellingPrice: number): {
  profit: number
  marginPercent: number
  markupPercent: number
} {
  const profit = sellingPrice - cost
  const marginPercent = Math.round((profit / sellingPrice) * 100)
  const markupPercent = Math.round((profit / cost) * 100)
  
  return { profit, marginPercent, markupPercent }
}

export function calculateStartupCosts(items: { name: string; cost: number; quantity: number }[]): {
  total: number
  breakdown: { item: string; total: number }[]
} {
  return {
    total: items.reduce((sum, item) => sum + (item.cost * item.quantity), 0),
    breakdown: items.map(item => ({
      item: item.name,
      total: item.cost * item.quantity,
    })),
  }
}