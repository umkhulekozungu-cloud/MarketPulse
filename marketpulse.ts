export const CONFIG = {
  premiumKey: 'marketpulse_premium',
  historyKey: 'marketpulse_history',
  countryKey: 'marketpulse_country',
  languageKey: 'marketpulse_language',
  payfastMerchantId: 'YOUR_MERCHANT_ID',
  payfastSandbox: true,
  paypalLink: 'https://paypal.me/YOURUSERNAME',
  appUrl: 'https://ais-dev-mnrw4bdictmt6fn65gsxk3-100118399751.europe-west2.run.app',
  pricing: { ZAR: 'R49', USD: '$9.99', EUR: '€8.99', GBP: '£7.99', AUD: '$12.99', BRL: 'R$29.99' },
  countries: [
    { code: 'US', name: 'USA', flag: '🇺🇸', currency: 'USD', language: 'en', timezone: 'America/New_York' },
    { code: 'CA', name: 'Canada', flag: '🇨🇦', currency: 'USD', language: 'en', timezone: 'America/Toronto' },
    { code: 'AU', name: 'Australia', flag: '🇦🇺', currency: 'AUD', language: 'en', timezone: 'Australia/Sydney' },
    { code: 'NZ', name: 'New Zealand', flag: '🇳🇿', currency: 'AUD', language: 'en', timezone: 'Pacific/Auckland' },
    { code: 'IE', name: 'Ireland', flag: '🇮🇪', currency: 'EUR', language: 'en', timezone: 'Europe/Dublin' },
    { code: 'BE', name: 'Belgium', flag: '🇧🇪', currency: 'EUR', language: 'fr', timezone: 'Europe/Brussels' },
    { code: 'FR', name: 'France', flag: '🇫🇷', currency: 'EUR', language: 'fr', timezone: 'Europe/Paris' },
    { code: 'BR', name: 'Brazil', flag: '🇧🇷', currency: 'BRL', language: 'pt', timezone: 'America/Sao_Paulo' },
    { code: 'GB', name: 'England/UK', flag: '🇬🇧', currency: 'GBP', language: 'en', timezone: 'Europe/London' },
    { code: 'ES', name: 'Spain', flag: '🇪🇸', currency: 'EUR', language: 'es', timezone: 'Europe/Madrid' },
    { code: 'IT', name: 'Italy', flag: '🇮🇹', currency: 'EUR', language: 'it', timezone: 'Europe/Rome' },
    { code: 'PR', name: 'Puerto Rico', flag: '🇵🇷', currency: 'USD', language: 'es', timezone: 'America/Puerto_Rico' },
    { code: 'ZA', name: 'South Africa', flag: '🇿🇦', currency: 'ZAR', language: 'en', timezone: 'Africa/Johannesburg' }
  ],
  languages: [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'pt', name: 'Português', flag: '🇧🇷' },
    { code: 'it', name: 'Italiano', flag: '🇮🇹' }
  ]
};

export const TRANSLATIONS: Record<string, any> = {
  en: {
    welcome: "Welcome to MarketPulse ⚡",
    tagline: "AI-powered social media marketing assistant",
    goPremium: "⭐ Go Premium — Unlock everything",
    premiumActive: "✓ Premium Active — All tools unlocked",
    captionGen: "Caption Generator",
    videoScript: "Video Script",
    postTemplates: "Post Templates",
    hashtagFinder: "Hashtag Finder",
    productRecommender: "Product Recommender",
    audienceFinder: "Audience Finder",
    adCopy: "Ad Copy",
    contentCalendar: "Content Calendar",
    whatsappGen: "WhatsApp Message",
    marketingTips: "Marketing Tips",
    globalTrends: "Global Trends",
    describeProduct: "Describe your product or service...",
    generate: "GENERATE ⚡",
    copy: "Copy",
    copied: "Copied! ✓",
    home: "Home",
    create: "Create",
    templates: "Templates",
    tools: "Tools",
    more: "More",
    selectCountry: "Select Your Country",
    selectLanguage: "Select Language",
    professional: "Professional",
    casual: "Casual",
    funny: "Funny",
    urgent: "Urgent",
    inspirational: "Inspirational"
  },
  fr: {
    welcome: "Bienvenue sur MarketPulse ⚡",
    tagline: "Assistant marketing IA pour réseaux sociaux",
    goPremium: "⭐ Passer au Premium — Tout débloquer",
    premiumActive: "✓ Premium Actif — Tous les outils débloqués",
    captionGen: "Générateur de Légendes",
    videoScript: "Script Vidéo",
    postTemplates: "Modèles de Post",
    hashtagFinder: "Recherche de Hashtags",
    productRecommender: "Recommandation de Produits",
    audienceFinder: "Recherche d'Audience",
    adCopy: "Copie Publicitaire",
    contentCalendar: "Calendrier de Contenu",
    whatsappGen: "Message WhatsApp",
    marketingTips: "Conseils Marketing",
    globalTrends: "Tendances Mondiales",
    describeProduct: "Décrivez votre produit ou service...",
    generate: "GÉNÉRER ⚡",
    copy: "Copier",
    copied: "Copié ! ✓",
    home: "Accueil",
    create: "Créer",
    templates: "Modèles",
    tools: "Outils",
    more: "Plus",
    selectCountry: "Choisissez votre pays",
    selectLanguage: "Choisir la langue",
    professional: "Professionnel",
    casual: "Décontracté",
    funny: "Drôle",
    urgent: "Urgent",
    inspirational: "Inspirant"
  },
  es: {
    welcome: "Bienvenido a MarketPulse ⚡",
    tagline: "Asistente de marketing IA para redes sociales",
    goPremium: "⭐ Hazte Premium — Desbloquea todo",
    premiumActive: "✓ Premium Activo — Todos los recursos desbloqueados",
    captionGen: "Generador de subtítulos",
    videoScript: "Guion de vídeo",
    postTemplates: "Plantillas de post",
    hashtagFinder: "Buscador de hashtags",
    productRecommender: "Recomendador de productos",
    audienceFinder: "Buscador de audiencia",
    adCopy: "Texto publicitario",
    contentCalendar: "Calendario de contenidos",
    whatsappGen: "Mensaje de WhatsApp",
    marketingTips: "Consejos de marketing",
    globalTrends: "Tendencias globales",
    describeProduct: "Describe tu producto o servicio...",
    generate: "GENERAR ⚡",
    copy: "Copiar",
    copied: "¡Copiado! ✓",
    home: "Inicio",
    create: "Crear",
    templates: "Plantillas",
    tools: "Herramientas",
    more: "Más",
    selectCountry: "Selecciona tu país",
    selectLanguage: "Seleccionar idioma",
    professional: "Profesional",
    casual: "Casual",
    funny: "Divertido",
    urgent: "Urgente",
    inspirational: "Inspirador"
  },
  pt: {
    welcome: "Bem-vindo ao MarketPulse ⚡",
    tagline: "Assistente de marketing IA para redes sociais",
    goPremium: "⭐ Seja Premium — Desbloqueie tudo",
    premiumActive: "✓ Premium Ativo — Todas as ferramentas desbloqueadas",
    captionGen: "Gerador de Legendas",
    videoScript: "Roteiro de Vídeo",
    postTemplates: "Modelos de Post",
    hashtagFinder: "Buscador de Hashtags",
    productRecommender: "Recomendador de Produtos",
    audienceFinder: "Buscador de Audiência",
    adCopy: "Texto Publicitário",
    contentCalendar: "Calendário de Conteúdo",
    whatsappGen: "Mensagem de WhatsApp",
    marketingTips: "Dicas de Marketing",
    globalTrends: "Tendências Globais",
    describeProduct: "Descreva seu produto ou serviço...",
    generate: "GERAR ⚡",
    copy: "Copiar",
    copied: "Copiado! ✓",
    home: "Início",
    create: "Criar",
    templates: "Modelos",
    tools: "Ferramentas",
    more: "Mais",
    selectCountry: "Selecione seu país",
    selectLanguage: "Selecionar idioma",
    professional: "Profissional",
    casual: "Casual",
    funny: "Engraçado",
    urgent: "Urgente",
    inspirational: "Inspirador"
  },
  it: {
    welcome: "Benvenuto su MarketPulse ⚡",
    tagline: "Assistente marketing IA per i social media",
    goPremium: "⭐ Passa a Premium — Sblocca tutto",
    premiumActive: "✓ Premium Attivo — Tutti gli strumenti sbloccati",
    captionGen: "Generatore di Didascalie",
    videoScript: "Script Video",
    postTemplates: "Modelli di Post",
    hashtagFinder: "Ricerca Hashtag",
    productRecommender: "Consigli Prodotti",
    audienceFinder: "Ricerca Pubblico",
    adCopy: "Testo Pubblicitario",
    contentCalendar: "Calendario Contenuti",
    whatsappGen: "Messaggio WhatsApp",
    marketingTips: "Consigli Marketing",
    globalTrends: "Tendenze Globali",
    describeProduct: "Descrivi il tuo prodotto o servizio...",
    generate: "GENERA ⚡",
    copy: "Copia",
    copied: "Copiato! ✓",
    home: "Home",
    create: "Crea",
    templates: "Modelli",
    tools: "Strumenti",
    more: "Altro",
    selectCountry: "Seleziona il tuo paese",
    selectLanguage: "Seleziona lingua",
    professional: "Professionale",
    casual: "Casuale",
    funny: "Divertente",
    urgent: "Urgente",
    inspirational: "Ispiratore"
  }
};

export const CAPTION_TEMPLATES: Record<string, any> = {
  en: {
    Facebook: {
      Professional: [
        "Are you looking to take your {product} to the next level? 🚀 Our solution is designed to help you achieve {benefit1} and {benefit2} effortlessly. Don't miss out on this opportunity to grow. Click the link in our bio to learn more! {brand}",
        "Introducing the new {product}. Expertly crafted for those who value {benefit1}. Experience the difference today. {brand} #Marketing #Success",
      ],
      Casual: [
        "Hey everyone! 👋 Just wanted to share this amazing {product} with you. It's been a game-changer for {benefit1}. Honestly, I don't know how I lived without it! Check it out here: {cta} {emoji1}",
        "Real talk: {product} is exactly what you need if you're tired of struggling with {benefit2}. Grab yours now! {emoji2}",
      ]
    },
    Instagram: {
      Professional: [
        "Elevate your lifestyle with {product}. ✨ Designed for {benefit1} and unmatched {benefit2}. Tap the link in bio to shop. {brand}",
        "Precision meets performance. Discover the {product}. {brand} #Premium #Style",
      ],
      Casual: [
        "Obsessed with my new {product}! 😍 It makes {benefit1} so much easier. You guys need this in your life! ✨ #MustHave #Vibes",
        "POV: You finally found the perfect {product} for {benefit2}. 🙌 Link in bio! {emoji1}",
      ]
    }
    // ... more templates would be here in a real app
  }
  // ... more languages
};

export const SCRIPT_TEMPLATES: Record<string, any> = {
  en: {
    TikTok: {
      Educational: {
        hook: "Stop scrolling! Did you know that {product} can actually help you with {benefit1}?",
        problem: "Most people struggle with {benefit2} every single day, and it's exhausting.",
        solution: "That's where {product} comes in. It's the ultimate hack for {benefit1}.",
        proof: "I've been using it for a week and the results are insane. Look at this!",
        cta: "Click the link in my bio to grab yours before they sell out! 🚀"
      }
    }
  }
};

export const HASHTAGS: Record<string, any> = {
  marketing: {
    high: ["#marketing", "#digitalmarketing", "#socialmedia", "#business", "#entrepreneur", "#branding", "#success", "#growth", "#strategy", "#onlinebusiness"],
    medium: ["#marketingtips", "#socialmediamarketing", "#contentmarketing", "#smallbusiness", "#marketingstrategy", "#startup", "#businessowner", "#creative", "#agency", "#workfromhome"],
    niche: ["#marketingassistant", "#marketpulse", "#socialmediatools", "#contentcreator", "#marketinghacks", "#growthmindset", "#digitalnomad", "#sidehustle", "#affiliatemarketing", "#ecommerce"]
  }
};

export const PRODUCT_NICHES = [
  { name: "Health & Fitness", emoji: "💪", reason: "High demand for weight loss and muscle gain solutions.", platform: "Instagram/TikTok", commission: "50-75%", difficulty: "Medium", source: "Digistore24" },
  { name: "Wealth & Finance", emoji: "💰", reason: "Everyone wants to make more money or save better.", platform: "YouTube/LinkedIn", commission: "40-60%", difficulty: "Hard", source: "MaxWeb" },
  { name: "Self-Help", emoji: "🧠", reason: "Personal growth is a massive evergreen market.", platform: "Facebook/Instagram", commission: "60-80%", difficulty: "Easy", source: "BuyGoods" },
  { name: "Tech Gadgets", emoji: "📱", reason: "New tech always generates excitement and clicks.", platform: "TikTok/YouTube", commission: "10-30%", difficulty: "Medium", source: "Amazon" },
  { name: "Pet Supplies", emoji: "🐾", reason: "Pet owners are passionate and willing to spend.", platform: "Facebook/TikTok", commission: "30-50%", difficulty: "Easy", source: "Chewy" }
];

export const AUDIENCE_PROFILES: Record<string, any> = {
  marketing: {
    primary: { age: "25-45", gender: "Mixed", income: "Middle-High", education: "University" },
    interests: ["Digital Marketing", "Entrepreneurship", "Social Media", "Small Business", "E-commerce", "SaaS", "Advertising", "Content Creation", "Remote Work", "Tech News"],
    platforms: ["LinkedIn", "Instagram", "Twitter", "Facebook", "TikTok"],
    behaviours: ["Frequent online shoppers", "Early adopters", "Business software users"],
    times: { US: "9 AM - 11 AM EST", ZA: "6 PM - 8 PM SAST", UK: "8 AM - 10 AM GMT" }
  }
};
