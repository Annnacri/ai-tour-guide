
export type Language = 'en' | 'pt' | 'fr' | 'es' | 'de' | 'it';

export const translations: Record<Language, any> = {
  en: {
    nav: { login: "Professional Login", start: "Get Started" },
    hero: {
      title: "Scale Your ",
      titleAccent: "Tour Agency",
      titleSuffix: " with AI Infrastructure",
      subtitle: "The all-in-one platform for guides who want to scale. Create high-margin itineraries, export white-label PDFs, and dominate OTAs in seconds.",
      ctaPrimary: "🚀 Start Free Trial",
      ctaSecondary: "📺 View Workflow",
      footer: "Trusted by 500+ premium guides • No credit card required",
      watchDemo: {
        title: "The Professional Workflow",
        step1: "1. Market Input",
        step1Desc: "Enter your destination and vibe (e.g., 'London Underground History').",
        step2: "2. AI Optimization",
        step2Desc: "Our engine analyzes competition and builds a high-margin route.",
        step3: "3. Export & Sell",
        step3Desc: "Generate a premium PDF with your QR code and sell on OTAs.",
        close: "Start Generating"
      }
    },
    demo: {
      title: "Intelligence Terminal",
      subtitle: "Experience the power of the Gemini engine. Free trial includes 3 high-conversion generations.",
      creditsLeft: "Trial generations remaining",
      upgradeNow: "Unlock Unlimited Access",
      continentsTitle: "Select Region Aura:",
      continents: {
        africa: "Africa",
        europe: "Europe",
        north_america: "N. America",
        south_america: "S. America",
        asia: "Asia",
        alentejo: "Exclusive Alentejo"
      },
      placeholder: "Describe the tour you want to build (e.g., 4h private tour in Lisbon)...",
      generateBtn: "🪄 Generate Commercial Tour",
      processingBtn: "Compiling Market Data...",
      savedToursTitle: "Project History",
      savedToursCount: "tours built",
      saveBtn: "Save Project",
      itineraryTitle: "Commercial Itinerary",
      pricingTitle: "Pricing Strategy",
      pricingClientSection: "Final Sale Price (for PDF)",
      pricingEditHint: "Edit this value to set your profit margin",
      exportPdf: "Export Premium PDF",
      pdfLocked: "PDF Export is a Professional Feature.",
      buySinglePdf: "Unlock this PDF for only €1.90",
      buySinglePdfDesc: "One-time payment for this specific itinerary. No subscription required.",
      orSubscribe: "Or get unlimited access from €9.99/mo",
      limitReachedTitle: "Trial Limit Reached",
      limitReachedDesc: "You've exhausted your free credits. Join our professional community to create unlimited tours and scale your business.",
    },
    features: {
      title: "Commercial-Grade Capabilities",
      subtitle: "Everything you need to run a high-margin tour agency.",
      items: [
        { title: "AI Generation", desc: "Advanced reasoning for unique routes." },
        { title: "Market Intel", desc: "Real-time competitor pricing analysis." },
        { title: "OTA Optimized", desc: "Perfect for GetYourGuide & Viator." },
        { title: "White-Label", desc: "Your branding on every document." },
        { title: "Analytics", desc: "Track your agency growth effortlessly." },
        { title: "Multi-Language", desc: "Scale to international markets instantly." }
      ]
    },
    testimonials: {
      title: "Elite Guide Success Stories",
      subtitle: "Join hundreds of professionals scaling their revenue.",
      items: [
        { name: "Marco Rossi", role: "Luxury Guide, Rome", quote: "Increased my booking value by 40% with these professional PDFs." },
        { name: "Sarah Jenkins", role: "Agency Owner, NYC", quote: "The speed of itinerary generation is a game changer for my team." },
        { name: "João Silva", role: "Private Guide, Lisbon", quote: "Finally, a tool built for the business side of tour guiding." }
      ]
    },
    cta: {
      title: "Ready to Scale Your\nAgency Infrastructure?",
      subtitle: "Join the professional community today. Start your 3-tour free trial.",
      primary: "Start Building Now",
      secondary: "Explore Terminal",
      footer: "Trusted by guides in 40+ countries."
    },
    pricing: {
      title: "Pricing Plans for Scalable Growth",
      subtitle: "From independent guides to global agencies. Choose your scale.",
      planActivated: "Professional Access Granted! 🚀",
      cryptoTitle: "Enterprise Security",
      cryptoNotice: "🚧 Crypto payments coming soon (Q4 2025). Now supporting Stripe for secure credit card billing.",
      plans: [
        { name: "Free Trial", desc: "Perfect for evaluation", btn: "Current Plan", features: ["3 tours total", "PDF Preview only", "Standard AI engine"] },
        { name: "Starter", desc: "For independent guides", btn: "Subscribe Starter", features: ["50 tours per month", "Premium PDF Export", "No Ads", "Basic Support"] },
        { name: "Professional", desc: "For agencies & scale", btn: "Go Pro Now", features: ["Unlimited tours", "White-label (No logo)", "Priority AI engine", "VIP Support"] }
      ]
    },
    pdf: {
      branding: "AI TOURGUIDE CREATOR • PROFESSIONAL SALES MATERIAL",
      overview: "TOUR OVERVIEW",
      itinerary: "PROPOSED ITINERARY",
      footer: "Generated by Professional AI Infrastructure"
    },
    footer: {
      desc: "Empowering the tourism industry with next-gen AI solutions.",
      product: "Platform",
      support: "Resources",
      company: "Legal",
      links: { features: "Features", pricing: "Pricing", help: "Support", about: "Our Story" },
      rights: "Proprietary SaaS Infrastructure. All rights reserved."
    },
    infoModals: {
      privacy: { title: "Privacy Policy", content: "We protect your agency data with enterprise-grade encryption." },
      terms: { title: "Terms of Service", content: "Usage is subject to professional ethics and local tourism laws." },
      about: { title: "Our Mission", content: "We bridge the gap between AI technology and professional tourism." },
      support: { title: "Support Center", content: "Contact us at travelnow351@gmail.com for dedicated help." },
      features: { title: "Our Capabilities", content: "Automated routing, market pricing, and premium document generation." }
    }
  },
  pt: {
    nav: { login: "Acesso Profissional", start: "Começar Agora" },
    hero: {
      title: "Escalone a sua ",
      titleAccent: "Agência de Tours",
      titleSuffix: " com Infraestrutura de IA",
      subtitle: "A plataforma tudo-em-um para guias que querem crescer. Crie roteiros de alta margem, exporte PDFs white-label e domine as OTAs em segundos.",
      ctaPrimary: "🚀 Começar Teste Grátis",
      ctaSecondary: "📺 Ver Fluxo de Trabalho",
      footer: "Confiado por +500 guias premium • Sem cartão necessário",
      watchDemo: {
        title: "O Fluxo Profissional",
        step1: "1. Entrada de Mercado",
        step1Desc: "Insira o destino e a energia do tour (ex: 'História Subterrânea de Londres').",
        step2: "2. Otimização por IA",
        step2Desc: "O nosso motor analisa a concorrência e cria uma rota de alta rentabilidade.",
        step3: "3. Exportar e Vender",
        step3Desc: "Gere um PDF premium com o seu QR code e venda nas OTAs.",
        close: "Começar a Gerar"
      }
    },
    demo: {
      title: "Terminal de Inteligência",
      subtitle: "Experimente o poder do motor Gemini. O seu teste gratuito inclui 3 gerações de alta conversão.",
      creditsLeft: "Gerações restantes no teste",
      upgradeNow: "Desbloquear Acesso Ilimitado",
      continentsTitle: "Selecione o Ambiente:",
      continents: {
        africa: "África",
        europe: "Europa",
        north_america: "Am. do Norte",
        south_america: "Am. do Sul",
        asia: "Ásia",
        alentejo: "Exclusivo Alentejo"
      },
      placeholder: "Descreva o tour que deseja criar (ex: tour privado de 4h em Lisboa)...",
      generateBtn: "🪄 Gerar Tour Comercial",
      processingBtn: "Compilando Dados...",
      savedToursTitle: "Histórico de Projetos",
      savedToursCount: "tours criados",
      saveBtn: "Guardar Projeto",
      itineraryTitle: "Itinerário Comercial",
      pricingTitle: "Estratégia de Preços",
      pricingClientSection: "Preço Final de Venda (PDF)",
      pricingEditHint: "Edite este valor para definir a sua margem de lucro",
      exportPdf: "Exportar PDF Premium",
      pdfLocked: "Exportação de PDF é Pro.",
      buySinglePdf: "Desbloquear este PDF por apenas €1.90",
      buySinglePdfDesc: "Pagamento único para este roteiro específico. Sem subscrição.",
      orSubscribe: "Ou tenha acesso ilimitado desde €9.99/mês",
      limitReachedTitle: "Limite de Teste Atingido",
      limitReachedDesc: "Esgotou os seus créditos gratuitos. Junte-se à nossa comunidade profissional para criar tours ilimitados e escalar o seu negócio.",
    },
    features: {
      title: "Capacidades de Nível Comercial",
      subtitle: "Tudo o que precisa para gerir uma agência de tours de alta margem.",
      items: [
        { title: "Geração por IA", desc: "Raciocínio avançado para rotas únicas." },
        { title: "Intel de Mercado", desc: "Análise de preços da concorrência em tempo real." },
        { title: "Otimizado para OTAs", desc: "Perfeito para GetYourGuide e Viator." },
        { title: "White-Label", desc: "A sua marca em todos os documentos." },
        { title: "Analytics", desc: "Acompanhe o crescimento da sua agência sem esforço." },
        { title: "Multi-Idioma", desc: "Escalone para mercados internacionais instantaneamente." }
      ]
    },
    testimonials: {
      title: "Histórias de Sucesso",
      subtitle: "Junte-se a centenas de profissionais que estão a escalar as suas receitas.",
      items: [
        { name: "Marco Rossi", role: "Guia de Luxo, Roma", quote: "Aumentei o valor das minhas reservas em 40% com estes PDFs profissionais." },
        { name: "Sarah Jenkins", role: "Dona de Agência, NYC", quote: "A velocidade de geração de roteiros é um divisor de águas para a minha equipa." },
        { name: "João Silva", role: "Guia Privado, Lisboa", quote: "Finalmente, uma ferramenta construída para o lado comercial do turismo." }
      ]
    },
    cta: {
      title: "Pronto para Escalar a\nInfraestrutura da Sua Agência?",
      subtitle: "Junte-se à comunidade profissional hoje. Comece o seu teste de 3 tours.",
      primary: "Começar a Criar",
      secondary: "Explorar Terminal",
      footer: "Confiado por guias em mais de 40 países."
    },
    pricing: {
      title: "Planos de Preços para Crescimento",
      subtitle: "De guias independentes a agências globais. Escolha a sua escala.",
      planActivated: "Acesso Profissional Ativado! 🚀",
      cryptoTitle: "Enterprise Security",
      cryptoNotice: "🚧 Crypto payments coming soon (Q4 2025). Now supporting Stripe for secure credit card billing.",
      plans: [
        { name: "Teste Grátis", desc: "Perfeito para avaliação", btn: "Plano Atual", features: ["3 tours no total", "Apenas preview de PDF", "Motor IA Standard"] },
        { name: "Starter", desc: "Para guias independentes", btn: "Subscrever Starter", features: ["50 tours por mês", "Exportação PDF Premium", "Sem Anúncios", "Suporte Básico"] },
        { name: "Profissional", desc: "Para agências e escala", btn: "Ser Pro Agora", features: ["Tours ilimitados", "White-label (Sem logo)", "Motor IA Prioritário", "Suporte VIP"] }
      ]
    },
    pdf: {
      branding: "AI TOURGUIDE CREATOR • MATERIAL DE VENDA PROFISSIONAL",
      overview: "VISÃO GERAL DO TOUR",
      itinerary: "ITINERÁRIO PROPOSTO",
      footer: "Gerado por Infraestrutura de IA Profissional"
    },
    footer: {
      desc: "Capacitando a indústria do turismo com soluções de IA de próxima geração.",
      product: "Plataforma",
      support: "Recursos",
      company: "Legal",
      links: { features: "Funcionalidades", pricing: "Preços", help: "Suporte", about: "A Nossa História" },
      rights: "Infraestrutura SaaS Proprietária. Todos os direitos reservados."
    },
    infoModals: {
      privacy: { title: "Política de Privacidade", content: "Protegemos os dados da sua agência com criptografia de nível empresarial." },
      terms: { title: "Termos de Serviço", content: "O uso está sujeito à ética profissional e leis locais de turismo." },
      about: { title: "Nossa Missão", content: "Unimos a tecnologia de IA ao turismo profissional de elite." },
      support: { title: "Centro de Suporte", content: "Contacte-nos em travelnow351@gmail.com para ajuda dedicada." },
      features: { title: "Nossas Capacidades", content: "Roteamento automático, preços de mercado e geração de documentos premium." }
    }
  },
  fr: {},
  es: {},
  de: {},
  it: {}
};
