// Social Agent - Instagram strategy, content calendar, captions

export interface SocialData {
  goals: string[]
  postingFrequency: string
  contentTypes: string[]
  strategy: string | null
  calendar30Days: DayContent[]
  captions: string[]
  hashtags: string[]
}

export interface DayContent {
  day: number
  contentType: string
  caption: string
  hashtags: string[]
}

const SAMPLE_CAPTIONS = [
  "Making magic happen, one step at a time ✨ What's your morning routine?",
  "The secret ingredient? Passion. What gets you out of bed in the morning?",
  "Quality over quantity, always. Double tap if you agree 👆",
  "Behind every great product is a story worth telling 📖",
  "Small steps lead to big changes. What's your first step?",
  "Design isn't just how it looks. It's how it feels.",
  "Building something meaningful takes time. Trust the process.",
  "Your vibe attracts your tribe. Who are you attracting?",
  "Innovation distinguishes between a leader and a follower 🚀",
  "The best time to start was yesterday. The next best time is now.",
]

const HASHTAG_SETS = [
  ['#entrepreneur', '#startup', '#business', '#hustle', '#motivation', '#success', '#marketing', '#branding'],
  ['#smallbusiness', '#creative', '#design', '#innovation', '#growth', '#mindset', '#goals', '#dream'],
  ['#brandstrategy', '#visualbranding', '#logodesign', '#brandidentity', '#brand', '#brandingtips', '#brandbuilding'],
  ['#socialmedia', '#instagram', '#instagood', '#contentcreator', '#digitalmarketing', '#marketingstrategy'],
  ['#businessowner', '#entrepreneurlife', '#businessmindset', '#startup', '#launch', '#newventure'],
]

export function generateContentCalendar(
  goals: string[],
  postingFrequency: string,
  contentTypes: string[]
): DayContent[] {
  const frequencyMap: Record<string, number> = {
    'Daily': 1,
    '3-5x per week': 4,
    'Weekly': 1,
  }
  
  const contentTypeMap: Record<string, string[]> = {
    'Photos': ['Photo post', 'Product shot', 'Lifestyle'],
    'Videos': ['Reel', 'Story', 'Video post'],
    'Reels': ['Tutorial reel', 'Behind-the-scenes', 'Trend'],
    'Stories': ['Daily story', 'Poll/story', 'Q&A'],
    'Mix': ['Photo', 'Reel', 'Story', 'Carousel'],
  }
  
  const selectedTypes = contentTypes.length > 0 ? contentTypes : ['Photos', 'Reels']
  const typesToUse = selectedTypes.flatMap(t => contentTypeMap[t] || ['Photo post'])
  
  const calendar: DayContent[] = []
  const captions = [...SAMPLE_CAPTIONS]
  
  const frequency = frequencyMap[postingFrequency] || 4
  
  for (let day = 1; day <= 30; day++) {
    const typeIndex = (day - 1) % typesToUse.length
    const contentType = typesToUse[typeIndex]
    
    const captionOptions = [
      `Day ${day}: ${contentType.toLowerCase()} — making progress one day at a time ✨`,
      `This is what building something real looks like. Day ${day} of the journey. 💪`,
      `${contentType} #{${day}}: Stay tuned for what's coming next 👀`,
      `Progress, not perfection. Day ${day} and counting 🚀`,
    ]
    
    calendar.push({
      day,
      contentType,
      caption: captionOptions[day % captionOptions.length],
      hashtags: HASHTAG_SETS[day % HASHTAG_SETS.length],
    })
  }
  
  return calendar
}

export function generateCaptionTemplates(brandName: string, industry: string): string[] {
  const templates = [
    `Introducing something new from ${brandName} — designed with you in mind 🎯 What's your take?`,
    `${industry} is evolving. Are you ready? We are. Here's what we've been working on...`,
    `The story behind [PRODUCT NAME] — it started with a simple idea. Double tap if you love a good origin story ✨`,
    `Your [DAY OF WEEK] just got better. Here's why... 💫`,
    `We asked, you answered. Here's what our community wants to see more of 👇`,
    `Not sure where to start? Here's a simple truth: progress beats perfection every time. What's your first step?`,
    `${brandName} update: We've been listening. Here's what we learned... 🎧`,
    `The making of [PRODUCT] — a thread 🧵`,
    `Your weekend isn't complete without this. Here's our pick for the perfect [DAY OF WEEK] vibe 🌟`,
    `Big news dropping soon. Stay tuned or subscribe to be the first to know 👇`,
  ]
  
  return templates
}

export function generateHashtagStrategy(industry: string): {
  primary: string[]
  secondary: string[]
  niche: string[]
} {
  const industryHashtags: Record<string, string[]> = {
    'Fashion & Apparel': ['#fashion', '#style', '#ootd', '#fashionblogger', '#streetwear', '#apparel'],
    'Food & Beverage': ['#foodie', '#foodporn', '#foodstagram', '#coffee', '#restaurant', '#foodphotography'],
    'Beauty & Cosmetics': ['#beauty', '#makeup', '#skincare', '#cosmetics', '#beautyblogger', '#beautycommunity'],
    'Tech & SaaS': ['#tech', '#saas', '#startup', '#software', '#technology', '#innovation'],
    'Fitness & Wellness': ['#fitness', '#wellness', '#gym', '#health', '#fitfam', '#wellnessjourney'],
    'Art & Design': ['#art', '#design', '#creative', '#artist', '#illustration', '#graphicdesign'],
    'Coaching & Consulting': ['#coach', '#consulting', '#businesscoach', '#leadership', '#personaldevelopment'],
    'E-commerce': ['#ecommerce', '#onlineshopping', '#shop', '#buy', '#shopping'],
  }
  
  const industryTags = industryHashtags[industry] || ['#business', '#entrepreneur', '#startup']
  
  return {
    primary: industryTags.slice(0, 4),
    secondary: ['#branding', '#marketing', '#growth', '#community', '#engagement'],
    niche: [`#${industry.toLowerCase().replace(/[^a-z]/g, '')}brand`, '#newbrand', '#launch2024'],
  }
}

export function getInstagramStrategy(goals: string[]): string {
  const goalText = goals.join(', ')
  
  return `
**Your Instagram Strategy**

Based on your goals (${goalText}), here's your winning formula:

**Content Pillars (40-30-20-10):**
• 40% Value/Educational — Tips, how-tos, behind-the-scenes
• 30% Community — User-generated content, engagement posts
• 20% Entertainment — Memes, reels, trending content
• 10% Sales — Product showcases, promotions

**Posting Schedule:**
• Best times: 9 AM, 12 PM, 7 PM
• Use Stories daily for behind-the-scenes
• Go live monthly for Q&A sessions

**Growth Tactics:**
1. Engage with 10 accounts daily in your niche
2. Reply to all comments within 1 hour
3. Use all 30 hashtags (mix of large + niche)
4. Collaborate with 2 micro-influencers monthly

**Metrics to Track:**
• Engagement rate (target: 3-5%)
• Follower growth (target: 5% monthly)
• Story views (target: 50% of followers)
• Link clicks (track via bit.ly)
  `.trim()
}