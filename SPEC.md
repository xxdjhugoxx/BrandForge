# BrandForge — AI Business Launch Platform

## Concept & Vision
**"Your brand, built by AI agents."**

BrandForge is an AI-powered platform where intelligent agents guide entrepreneurs through building a complete business — from brand name and logo, to website, Instagram presence, business plan, loan strategies, and product pricing. It's like having a full marketing team in your pocket.

**The Experience:** Clients chat with AI agents who ask smart questions, understand their vision, and deliver tangible assets (logos, websites, plans) in real-time.

---

## Design Language

**Aesthetic:** Dark executive with electric accents — premium SaaS meets startup accelerator. Feels like a high-end tool for serious entrepreneurs.

**Colors:**
- Background: `#09090B` (near-black)
- Surface: `#18181B` (card backgrounds)
- Border: `#27272A`
- Primary: `#8B5CF6` (violet — "creation" energy)
- Secondary: `#06B6D4` (cyan — "strategy" energy)
- Accent: `#F59E0B` (amber — "action/money")
- Text: `#FAFAFA`
- Text Muted: `#71717A`

**Typography:**
- Headings: Inter (700-800 weight)
- Body: Inter (400-500)
- Monospace: JetBrains Mono (for outputs/code)

**Motion:**
- Agent typing indicators with animated dots
- Smooth slide-in for new content
- Logo generation: spinning border → reveal
- Progress bar animates between steps

---

## Architecture

### Multi-Agent System

**5 Core Agents:**

1. **Brand Agent** — Generates brand names, creates SVG logos
2. **Website Agent** — Builds the brand website (HTML/CSS/React)
3. **Social Agent** — Instagram strategy, content calendar, captions
4. **Finance Agent** — Loan strategies, product pricing, profit margins
5. **Business Agent** — Full business plan, growth strategy, next steps

### Client Flow

```
Onboarding → Brand Discovery → Logo Generation → Website Build → Social Setup → Finance Planning → Business Plan
```

Each step is an AI conversation + tangible deliverables.

---

## Screens

### 1. Landing / Onboarding
- Brief intro + "Start Building" CTA
- Client intake form (name, email, business type, budget)

### 2. Brand Studio (Main Dashboard)
- Progress tracker (7 steps)
- Active agent chat interface
- Generated assets gallery

### 3. Agent Chat
- Chat bubbles with agent avatar
- Typing indicator when agent "thinks"
- Input field for client responses
- Quick-reply chips for common answers

### 4. Assets Gallery
- Generated logos (SVG download)
- Website preview (live URL or QR code)
- Instagram grid preview
- PDF business plan download

### 5. Finance Calculator
- Product pricing tool
- Loan calculator
- Profit margin estimator

---

## Features

### Brand Agent
- [ ] Chat interview: industry, style preferences, target audience
- [ ] Generate 5 brand name options
- [ ] Client picks or iterates
- [ ] Generate SVG logo (color + b/w variants)
- [ ] Download logo package (SVG, PNG)

### Website Agent
- [ ] Ask about website needs (pages, features, style)
- [ ] Generate landing page HTML/CSS
- [ ] Generate full website based on brand
- [ ] Preview in iframe
- [ ] Download as ZIP

### Social Agent
- [ ] Ask about Instagram goals
- [ ] Generate content strategy
- [ ] Create 30-day content calendar
- [ ] Generate 10 sample captions
- [ ] Hashtag strategy

### Finance Agent
- [ ] Product ideas based on brand
- [ ] Pricing calculator (cost + margin)
- [ ] Loan options (SBA, personal, crowdfunding)
- [ ] Revenue projections

### Business Agent
- [ ] Generate full business plan PDF
- [ ] Next steps checklist
- [ ] Milestone tracker
- [ ] Resource links

---

## Technical Stack

- **Frontend:** Next.js 14 (App Router), React, Tailwind
- **AI:** OpenAI GPT-4o via LiteLLM proxy
- **Logo Gen:** React SVG generation + export
- **Website Gen:** HTML/CSS string generation
- **Storage:** Client workspaces in `/brandforge/clients/{clientId}/`
- **Auth:** Simple session-based (email intake)

---

## File Structure
```
brandforge/
├── app/
│   ├── page.tsx              # Landing
│   ├── studio/
│   │   └── [clientId]/      # Client workspace
│   │       ├── page.tsx      # Main dashboard
│   │       ├── brand.tsx     # Brand agent
│   │       ├── website.tsx    # Website agent
│   │       ├── social.tsx    # Social agent
│   │       ├── finance.tsx   # Finance agent
│   │       └── plan.tsx      # Business plan
│   └── components/
│       ├── AgentChat.tsx
│       ├── LogoGenerator.tsx
│       ├── WebsitePreview.tsx
│       ├── ProgressTracker.tsx
│       └── QuickReplies.tsx
├── lib/
│   ├── agents/
│   │   ├── brand.ts
│   │   ├── website.ts
│   │   ├── social.ts
│   │   ├── finance.ts
│   │   └── business.ts
│   └── utils.ts
└── package.json
```

---

## Deliverables Per Client

When complete, client receives:
1. Brand name + trademark guidance
2. Logo package (SVG, PNG, social media versions)
3. Full website (hosted or downloadable)
4. Instagram strategy document
5. Product catalog with pricing
6. Business plan PDF
7. Loan application roadmap
8. 30-day action plan
