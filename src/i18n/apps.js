// Copy for the "Applications" page (custom app development), merged into
// translations as `t.apps`. Keep FR and EN key-for-key.

export const apps = {
  fr: {
    teaser: {
      eyebrow: "Nouveau · Création d'applications",
      title: "Besoin d'une application, pas seulement d'une automatisation?",
      text: "Je développe aussi des applications web et mobiles sur mesure pour les entreprises, les particuliers et les projets de tout genre : portail client, outil interne, MVP, boutique en ligne ou application avec IA.",
      points: ["Maquette et prix fixe avant le développement", "Code et accès qui vous appartiennent", "IA et automatisations intégrées si besoin"],
      cta: "Découvrir l'offre applications",
      secondary: "Voir le pack",
    },
    audiences: {
      eyebrow: "Pour qui",
      title: "Une application pensée pour votre réalité",
      subtitle:
        "Entreprise, travailleur autonome ou particulier : je transforme votre idée en application fonctionnelle, simple à utiliser et prête à grandir.",
      cta: "Parler de mon projet",
      items: [
        {
          title: "Pour les entreprises",
          tagline: "Des outils qui collent à vos processus.",
          points: [
            "Portail client ou espace membre",
            "Outil interne, tableau de bord, CRM sur mesure",
            "Prise de rendez-vous, devis et facturation en ligne",
            "IA intégrée : assistant, recherche dans vos documents",
          ],
        },
        {
          title: "Pour les particuliers",
          tagline: "Votre idée, enfin concrète.",
          points: [
            "Application personnelle ou familiale",
            "Site vitrine ou portfolio professionnel",
            "Outil pour une association, un club ou un événement",
            "Accompagnement clair, sans jargon technique",
          ],
        },
        {
          title: "Projets de tout genre",
          tagline: "Startup, MVP ou idée originale.",
          points: [
            "Prototype (MVP) pour tester une idée rapidement",
            "Plateforme SaaS ou marketplace",
            "Boutique en ligne et paiements Stripe",
            "Automatisations et API connectées à l'application",
          ],
        },
      ],
    },
    kinds: {
      eyebrow: "Ce que je développe",
      title: "Du web au mobile, avec l'IA en plus",
      subtitle: "Des technologies modernes et éprouvées, choisies selon votre projet et votre budget.",
      items: [
        { title: "Applications web", text: "Accessibles depuis n'importe quel navigateur, sur ordinateur comme sur téléphone." },
        { title: "Applications mobiles", text: "Applications installables (PWA) ou natives iOS et Android selon le besoin." },
        { title: "Outils internes et tableaux de bord", text: "Vos données réunies au même endroit, avec les bons accès pour chaque personne." },
        { title: "Applications propulsées par l'IA", text: "Assistants, chatbots, analyse de documents : Claude et OpenAI au cœur de l'outil." },
        { title: "Sites et boutiques en ligne", text: "Rapides, bilingues, bien référencés, avec paiement en ligne si nécessaire." },
        { title: "Back-end, API et bases de données", text: "Comptes utilisateurs, sécurité, intégrations : une base solide pour grandir." },
      ],
      stackTitle: "Technologies",
      stack: ["React", "Next.js", "React Native", "Node.js", "Supabase", "PostgreSQL", "Stripe", "Claude / OpenAI"],
    },
    steps: {
      eyebrow: "Déroulement",
      title: "De l'idée à l'application en ligne",
      subtitle: "Vous voyez votre application avancer à chaque étape, et vous validez avant que je passe à la suivante.",
      items: [
        { label: "Étape 1", title: "Appel découverte", text: "On clarifie votre idée, vos utilisateurs et les fonctions essentielles. Gratuit." },
        { label: "Étape 2", title: "Maquette et devis", text: "Une maquette des écrans principaux et un prix fixe, avant tout développement." },
        { label: "Étape 3", title: "Développement", text: "Livraisons régulières que vous pouvez tester vous-même, avec vos retours intégrés." },
        { label: "Étape 4", title: "Mise en ligne et suivi", text: "Publication, documentation, formation et ajustements après le lancement." },
      ],
      included: "Inclus dans chaque projet",
      includedItems: [
        "Prix fixe après la maquette",
        "Code et accès qui vous appartiennent",
        "Design adapté au mobile",
        "Version française et anglaise possible",
        "30 jours d'ajustements après la mise en ligne",
      ],
      prefill: "Création d'application — {title}. Mon idée : ",
    },
  },

  en: {
    teaser: {
      eyebrow: "New · App development",
      title: "Need an app, not just an automation?",
      text: "I also build custom web and mobile apps for businesses, individuals and projects of every kind: client portal, internal tool, MVP, online store or AI-powered app.",
      points: ["Mockup and fixed price before development", "Code and accounts you own", "Built-in AI and automations if needed"],
      cta: "Explore app development",
      secondary: "See the package",
    },
    audiences: {
      eyebrow: "Who it's for",
      title: "An app built around how you actually work",
      subtitle:
        "Business, freelancer or individual: I turn your idea into a working app that's easy to use and ready to grow.",
      cta: "Talk about my project",
      items: [
        {
          title: "For businesses",
          tagline: "Tools that fit your processes.",
          points: [
            "Client portal or members area",
            "Internal tool, dashboard, custom CRM",
            "Online booking, quotes and invoicing",
            "Built-in AI: assistant, search across your documents",
          ],
        },
        {
          title: "For individuals",
          tagline: "Your idea, finally real.",
          points: [
            "Personal or family app",
            "Showcase website or professional portfolio",
            "A tool for a non-profit, club or event",
            "Clear guidance, no technical jargon",
          ],
        },
        {
          title: "Projects of every kind",
          tagline: "Startup, MVP or an original idea.",
          points: [
            "Prototype (MVP) to test an idea quickly",
            "SaaS platform or marketplace",
            "Online store with Stripe payments",
            "Automations and APIs connected to the app",
          ],
        },
      ],
    },
    kinds: {
      eyebrow: "What I build",
      title: "From web to mobile, with AI on top",
      subtitle: "Modern, proven technologies, chosen to fit your project and your budget.",
      items: [
        { title: "Web apps", text: "Available from any browser, on desktop and on phones." },
        { title: "Mobile apps", text: "Installable apps (PWA) or native iOS and Android apps, depending on the need." },
        { title: "Internal tools & dashboards", text: "All your data in one place, with the right access for each person." },
        { title: "AI-powered apps", text: "Assistants, chatbots, document analysis: Claude and OpenAI at the core of the tool." },
        { title: "Websites & online stores", text: "Fast, bilingual, search-friendly, with online payments when needed." },
        { title: "Back end, APIs & databases", text: "User accounts, security, integrations: a solid foundation to grow on." },
      ],
      stackTitle: "Technologies",
      stack: ["React", "Next.js", "React Native", "Node.js", "Supabase", "PostgreSQL", "Stripe", "Claude / OpenAI"],
    },
    steps: {
      eyebrow: "How it works",
      title: "From idea to a live app",
      subtitle: "You see your app take shape at every step, and you sign off before I move on to the next one.",
      items: [
        { label: "Step 1", title: "Discovery call", text: "We clarify your idea, your users and the must-have features. Free." },
        { label: "Step 2", title: "Mockup & quote", text: "A mockup of the main screens and a fixed price, before any development." },
        { label: "Step 3", title: "Development", text: "Regular releases you can test yourself, with your feedback built in." },
        { label: "Step 4", title: "Launch & follow-up", text: "Go-live, documentation, training and adjustments after launch." },
      ],
      included: "Included in every project",
      includedItems: [
        "Fixed price after the mockup",
        "Code and accounts you own",
        "Mobile-friendly design",
        "English and French versions available",
        "30 days of adjustments after launch",
      ],
      prefill: "App development — {title}. My idea: ",
    },
  },
};
