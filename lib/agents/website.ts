// Website Agent - Generates brand websites

export interface WebsiteData {
  type: 'landing' | 'full' | 'store'
  pages: string[]
  features: string[]
  heroContent: string
  aboutContent: string
  contactForm: boolean
  emailSignup: boolean
  productGallery: boolean
  htmlCode: string | null
}

export function generateWebsiteHtml(
  brandName: string,
  primaryColor: string,
  secondaryColor: string,
  websiteType: 'landing' | 'full' | 'store',
  heroContent: string,
  aboutContent: string
): string {
  const styles = `
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      :root {
        --bg: #09090B;
        --surface: #18181B;
        --border: #27272A;
        --primary: ${primaryColor};
        --secondary: ${secondaryColor};
        --text: #FAFAFA;
        --muted: #71717A;
      }
      body { font-family: 'Inter', -apple-system, sans-serif; background: var(--bg); color: var(--text); line-height: 1.6; }
      .container { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
      
      /* Nav */
      nav { padding: 20px 0; border-bottom: 1px solid var(--border); }
      nav .container { display: flex; justify-content: space-between; align-items: center; }
      .logo { font-size: 24px; font-weight: 800; color: var(--primary); }
      
      /* Hero */
      .hero { padding: 100px 0; text-align: center; }
      .hero h1 { font-size: 64px; font-weight: 800; margin-bottom: 24px; background: linear-gradient(135deg, var(--primary), var(--secondary)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
      .hero p { font-size: 20px; color: var(--muted); max-width: 600px; margin: 0 auto 40px; }
      .cta { display: inline-block; padding: 16px 40px; background: var(--primary); color: white; text-decoration: none; border-radius: 12px; font-weight: 600; transition: transform 0.2s; }
      .cta:hover { transform: scale(1.05); }
      
      /* Features */
      .features { padding: 80px 0; background: var(--surface); }
      .features h2 { text-align: center; font-size: 40px; margin-bottom: 48px; }
      .features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 32px; }
      .feature { padding: 32px; background: var(--bg); border-radius: 16px; border: 1px solid var(--border); }
      .feature h3 { font-size: 24px; margin-bottom: 12px; color: var(--primary); }
      .feature p { color: var(--muted); }
      
      /* About */
      .about { padding: 80px 0; }
      .about-content { max-width: 800px; margin: 0 auto; }
      .about h2 { font-size: 40px; margin-bottom: 24px; }
      .about p { font-size: 18px; color: var(--muted); margin-bottom: 16px; }
      
      /* Contact */
      .contact { padding: 80px 0; background: var(--surface); }
      .contact h2 { text-align: center; font-size: 40px; margin-bottom: 32px; }
      .contact-form { max-width: 500px; margin: 0 auto; }
      .form-group { margin-bottom: 20px; }
      .form-group label { display: block; margin-bottom: 8px; font-weight: 500; }
      .form-group input, .form-group textarea { width: 100%; padding: 14px; background: var(--bg); border: 1px solid var(--border); border-radius: 8px; color: var(--text); }
      .form-group textarea { min-height: 120px; resize: vertical; }
      .submit-btn { width: 100%; padding: 16px; background: var(--primary); border: none; border-radius: 8px; color: white; font-weight: 600; cursor: pointer; }
      .submit-btn:hover { opacity: 0.9; }
      
      /* Footer */
      footer { padding: 40px 0; text-align: center; border-top: 1px solid var(--border); color: var(--muted); }
      
      /* Responsive */
      @media (max-width: 768px) {
        .hero h1 { font-size: 40px; }
        .hero p { font-size: 16px; }
      }
    </style>
  `

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${brandName}</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  ${styles}
</head>
<body>
  <nav>
    <div class="container">
      <div class="logo">${brandName}</div>
      <a href="#contact" class="cta">Get Started</a>
    </div>
  </nav>

  <section class="hero">
    <div class="container">
      <h1>${heroContent}</h1>
      <p>Your vision, brought to life. Premium quality meets modern design.</p>
      <a href="#contact" class="cta">Start Your Journey</a>
    </div>
  </section>

  <section class="features">
    <div class="container">
      <h2>What We Offer</h2>
      <div class="features-grid">
        <div class="feature">
          <h3>✨ Premium Quality</h3>
          <p>Every product is crafted with attention to detail and made to last.</p>
        </div>
        <div class="feature">
          <h3>🚀 Fast Delivery</h3>
          <p>Quick turnaround without compromising on quality.</p>
        </div>
        <div class="feature">
          <h3>💎 Unique Design</h3>
          <p>Stand out from the crowd with distinctive aesthetics.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="about">
    <div class="container">
      <div class="about-content">
        <h2>About Us</h2>
        <p>${aboutContent}</p>
        <p>We believe in creating products that make a difference. Every piece is designed with purpose and passion.</p>
      </div>
    </div>
  </section>

  <section class="contact" id="contact">
    <div class="container">
      <h2>Get In Touch</h2>
      <div class="contact-form">
        <div class="form-group">
          <label>Name</label>
          <input type="text" placeholder="Your name">
        </div>
        <div class="form-group">
          <label>Email</label>
          <input type="email" placeholder="your@email.com">
        </div>
        <div class="form-group">
          <label>Message</label>
          <textarea placeholder="Tell us about your project..."></textarea>
        </div>
        <button class="submit-btn">Send Message</button>
      </div>
    </div>
  </section>

  <footer>
    <div class="container">
      <p>&copy; 2024 ${brandName}. All rights reserved.</p>
    </div>
  </footer>

  <script>
    // Simple form handling
    document.querySelector('.submit-btn').addEventListener('click', function() {
      const name = document.querySelector('input[type="text"]').value;
      const email = document.querySelector('input[type="email"]').value;
      const message = document.querySelector('textarea').value;
      
      if (!name || !email || !message) {
        alert('Please fill in all fields');
        return;
      }
      
      this.textContent = 'Message Sent!';
      this.style.background = '#10B981';
      this.disabled = true;
      
      setTimeout(() => {
        this.textContent = 'Send Message';
        this.style.background = '${primaryColor}';
        this.disabled = false;
        document.querySelector('input[type="text"]').value = '';
        document.querySelector('input[type="email"]').value = '';
        document.querySelector('textarea').value = '';
      }, 2000);
    });
  </script>
</body>
</html>`
}

export function getLandingPageSteps(): string[] {
  return [
    "What type of website do you need? (landing page / full site / online store)",
    "What are the key features you want? (contact form / email signup / product gallery)",
    "What should your hero section say? (1 sentence about your brand)",
    "Tell us about your brand in a few sentences"
  ]
}

export function getWebsiteRecommendations(budget: string): { hosting: string; price: string; features: string }[] {
  const recommendations = {
    'Under $1,000': [
      { hosting: 'Netlify', price: 'Free', features: 'Free SSL, CDN, custom domain' },
      { hosting: 'Vercel', price: 'Free', features: 'Fast hosting, easy deploys' },
      { hosting: 'GitHub Pages', price: 'Free', features: 'Static site hosting' },
    ],
    '$1,000 - $5,000': [
      { hosting: 'Webflow', price: '$16/mo', features: 'Visual editor, CMS, hosting' },
      { hosting: 'Squarespace', price: '$16/mo', features: 'Templates, analytics, email' },
      { hosting: 'Shopify Basic', price: '$29/mo', features: 'Online store, payments, inventory' },
    ],
    '$5,000 - $10,000': [
      { hosting: 'Shopify', price: '$79/mo', features: 'Full e-commerce, staff accounts, analytics' },
      { hosting: 'Custom Build', price: '$5,000-10,000', features: 'Custom design, development, CMS' },
    ],
    '$10,000 - $25,000': [
      { hosting: 'Custom Build', price: '$15,000-25,000', features: 'Full custom platform, CRM, marketing automation' },
    ],
    'Over $25,000': [
      { hosting: 'Enterprise', price: '$25,000+', features: 'Full custom solution with ongoing support' },
    ],
  }
  
  return recommendations[budget as keyof typeof recommendations] || recommendations['$1,000 - $5,000']
}