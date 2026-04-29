// Brand Agent - Generates brand names and SVG logos

export interface BrandData {
  names: string[]
  selectedName: string | null
  style: string | null
  targetAudience: string | null
  colorPreferences: string[]
  logoSvg: string | null
  logoVariants: { name: string; svg: string }[]
}

// Generate brand name suggestions based on business type and vision
export function generateBrandNames(
  businessType: string,
  vision: string,
  style: string,
  count: number = 5
): string[] {
  const descriptors = {
    minimal: ['Lume', 'Nuo', 'Zen', 'Muji', 'Mono', 'Pure', 'Clear'],
    modern: ['Flux', 'Nexus', 'Pulse', 'Kin', 'Nova', 'Arc', 'Byte'],
    bold: ['Titan', 'Raw', 'Edge', 'Volt', 'Riot', 'Blaze', 'Fury'],
    luxury: ['Élance', 'Noir', 'Aura', 'Prestige', 'Luxe', 'Opulent', 'Regal'],
    playful: ['Pop', 'Bounce', 'Wink', 'Jolt', 'Zest', 'Sprout', 'Charm'],
    edgy: ['Zero', 'Null', 'Void', 'Ghost', 'Shadow', 'Chrome', 'Cyber'],
    eco: ['Verde', 'Terra', 'Root', 'Bloom', 'Earth', 'Stem', 'Leaf'],
    tech: ['Cube', 'Grid', 'Node', 'Sync', 'Cloud', 'Stack', 'Logic'],
  }

  const suffixes = ['', 'co', 'labs', 'studios', 'works', 'house', ' Collective', ' Studio', ' Co.']
  const prefixes = ['', 'the ', 'a ', 'my ']

  const words = vision.toLowerCase().split(/[\s,]+/).filter(w => w.length > 3)
  const styleWords = descriptors[style as keyof typeof descriptors] || descriptors.modern

  const names: string[] = []
  
  // Mix and match strategies
  const strategy = Math.floor(Math.random() * 3)
  
  if (strategy === 0) {
    // Pure creative names
    for (let i = 0; i < count; i++) {
      const word = styleWords[Math.floor(Math.random() * styleWords.length)]
      const suffix = suffixes[Math.floor(Math.random() * suffixes.length)]
      names.push(word + suffix)
    }
  } else if (strategy === 1) {
    // Combine vision word with style word
    for (let i = 0; i < count && i < words.length; i++) {
      const word = styleWords[Math.floor(Math.random() * styleWords.length)]
      names.push(word + words[i].charAt(0).toUpperCase() + words[i].slice(1))
    }
    // Fill remaining
    for (let i = names.length; i < count; i++) {
      const word = styleWords[Math.floor(Math.random() * styleWords.length)]
      names.push(word + suffixes[Math.floor(Math.random() * suffixes.length)])
    }
  } else {
    // Short and punchy
    const shortWords = ['Apex', 'Bloom', 'Drift', 'Echo', 'Flow', 'Glow', 'Haven', 'Ignite', 'Jade', 'Keen', 'Lush', 'Muse', 'Nest', 'Onyx', 'Peak', 'Quest', 'Rise', 'Spark', 'Trend', 'Up', 'Veil', 'Wave', 'X', 'Yield', 'Zeal']
    for (let i = 0; i < count; i++) {
      names.push(shortWords[Math.floor(Math.random() * shortWords.length)])
    }
  }

  return [...new Set(names)].slice(0, count)
}

// Generate SVG logo based on brand name and style
export function generateLogoSvg(
  brandName: string,
  style: string,
  primaryColor: string = '#8B5CF6',
  secondaryColor: string = '#06B6D4'
): string {
  const initials = brandName.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
  
  // Different logo styles
  const styles: Record<string, string> = {
    minimal: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
        <rect width="200" height="200" fill="#09090B"/>
        <text x="100" y="115" font-family="Inter, sans-serif" font-size="72" font-weight="700" fill="${primaryColor}" text-anchor="middle">${initials}</text>
        <line x1="60" y1="140" x2="140" y2="140" stroke="${secondaryColor}" stroke-width="4" stroke-linecap="round"/>
      </svg>
    `,
    modern: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
        <rect width="200" height="200" fill="#09090B"/>
        <polygon points="100,30 170,100 100,170 30,100" fill="none" stroke="${primaryColor}" stroke-width="6"/>
        <polygon points="100,50 150,100 100,150 50,100" fill="${secondaryColor}" opacity="0.3"/>
        <text x="100" y="115" font-family="Inter, sans-serif" font-size="48" font-weight="800" fill="white" text-anchor="middle">${initials}</text>
      </svg>
    `,
    bold: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
        <rect width="200" height="200" fill="#09090B"/>
        <rect x="30" y="30" width="140" height="140" fill="${primaryColor}" rx="20"/>
        <text x="100" y="120" font-family="Inter, sans-serif" font-size="64" font-weight="900" fill="white" text-anchor="middle">${initials}</text>
      </svg>
    `,
    luxury: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
        <rect width="200" height="200" fill="#09090B"/>
        <circle cx="100" cy="100" r="70" fill="none" stroke="${primaryColor}" stroke-width="2"/>
        <circle cx="100" cy="100" r="55" fill="none" stroke="${secondaryColor}" stroke-width="1"/>
        <text x="100" y="115" font-family="Inter, sans-serif" font-size="56" font-weight="600" fill="${primaryColor}" text-anchor="middle" letter-spacing="4">${initials}</text>
      </svg>
    `,
    playful: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
        <rect width="200" height="200" fill="#09090B" rx="40"/>
        <circle cx="100" cy="100" r="60" fill="${primaryColor}"/>
        <text x="100" y="120" font-family="Inter, sans-serif" font-size="56" font-weight="800" fill="white" text-anchor="middle">${initials}</text>
        <circle cx="145" cy="55" r="20" fill="${secondaryColor}"/>
      </svg>
    `,
    eco: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
        <rect width="200" height="200" fill="#09090B"/>
        <path d="M100,30 Q150,80 100,170 Q50,80 100,30" fill="${primaryColor}" opacity="0.8"/>
        <path d="M100,50 Q130,85 100,150 Q70,85 100,50" fill="${secondaryColor}" opacity="0.6"/>
        <text x="100" y="115" font-family="Inter, sans-serif" font-size="40" font-weight="700" fill="white" text-anchor="middle">${initials}</text>
      </svg>
    `,
    tech: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
        <rect width="200" height="200" fill="#09090B"/>
        <rect x="40" y="40" width="120" height="120" fill="none" stroke="${primaryColor}" stroke-width="4"/>
        <rect x="55" y="55" width="90" height="90" fill="none" stroke="${secondaryColor}" stroke-width="2"/>
        <text x="100" y="115" font-family="JetBrains Mono, monospace" font-size="48" font-weight="700" fill="${primaryColor}" text-anchor="middle">${initials}</text>
      </svg>
    `,
  }

  return styles[style] || styles.modern
}

// Generate full logo package
export function generateLogoPackage(brandName: string, style: string): {
  primary: string
  iconOnly: string
  blackWhite: string
  socialMedia: string
} {
  const initials = brandName.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
  
  const primary = generateLogoSvg(brandName, style)
  
  const iconOnly = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <rect width="100" height="100" fill="#09090B"/>
      <text x="50" y="65" font-family="Inter, sans-serif" font-size="48" font-weight="800" fill="#8B5CF6" text-anchor="middle">${initials}</text>
    </svg>
  `
  
  const blackWhite = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <rect width="200" height="200" fill="white"/>
      <text x="100" y="115" font-family="Inter, sans-serif" font-size="72" font-weight="700" fill="black" text-anchor="middle">${initials}</text>
      <line x1="60" y1="140" x2="140" y2="140" stroke="black" stroke-width="4" stroke-linecap="round"/>
    </svg>
  `
  
  const socialMedia = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
      <rect width="400" height="400" fill="#09090B"/>
      <rect x="50" y="50" width="300" height="300" rx="60" fill="#8B5CF6"/>
      <text x="200" y="240" font-family="Inter, sans-serif" font-size="144" font-weight="900" fill="white" text-anchor="middle">${initials}</text>
    </svg>
  `
  
  return { primary, iconOnly, blackWhite, socialMedia }
}