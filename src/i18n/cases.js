// Extra use cases for the Solutions page filter, appended to `cases.items`
// in translations.js (fr.js / en.js are near the 500-line limit).
// Same shape as the existing items; keep FR and EN in the same order.
// Gains are typical estimates, as stated in the section subtitle.

export const moreCases = {
  fr: [
    // --- Service client ---
    {
      category: "support",
      industry: "Restauration · hôtellerie",
      title: "Réservations et questions gérées 24/7",
      problem: "Le téléphone sonne pendant le service et les messages du soir restent sans réponse jusqu'au lendemain.",
      flow: ["Message WhatsApp ou formulaire reçu", "L'agent vérifie les disponibilités et répond", "Réservation confirmée dans l'agenda"],
      gain: "Aucun message manqué",
      tools: ["WhatsApp", "Google Calendar", "Claude"],
    },
    {
      category: "support",
      industry: "Logiciel · SaaS",
      title: "Billets de support triés et pré-rédigés",
      problem: "Tous les billets arrivent dans la même file : bugs, facturation et questions simples se mélangent.",
      flow: ["Billet ou courriel reçu", "Classement par sujet et urgence, réponse brouillon", "Assignation à la bonne personne dans Slack"],
      gain: "Temps de 1re réponse ÷ 3",
      tools: ["Gmail", "Slack", "OpenAI"],
    },
    {
      category: "support",
      industry: "Commerce en ligne",
      title: "Avis clients analysés et répondus",
      problem: "Les avis s'accumulent sur plusieurs plateformes et les clients mécontents attendent une réponse.",
      flow: ["Nouvel avis détecté", "Analyse du ton et rédaction d'une réponse adaptée", "Alerte immédiate si avis négatif"],
      gain: "2 à 4 h / semaine",
      tools: ["Shopify", "Claude", "Slack"],
    },
    {
      category: "support",
      industry: "Services professionnels",
      title: "FAQ intelligente branchée sur vos documents",
      problem: "Les clients posent des questions dont la réponse se trouve déjà dans vos guides et contrats.",
      flow: ["Question posée sur le site ou par courriel", "Recherche dans vos documents internes", "Réponse sourcée, ou transfert à un humain"],
      gain: "40 à 60 % des questions résolues",
      tools: ["Notion", "Google Drive", "Claude"],
    },

    // --- Ventes ---
    {
      category: "sales",
      industry: "B2B · services",
      title: "Relances de devis qui ne s'oublient plus",
      problem: "Les devis envoyés restent sans suivi et des ventes se perdent faute de relance au bon moment.",
      flow: ["Devis envoyé et enregistré", "Relances personnalisées à J+3 et J+7", "Fiche CRM mise à jour selon la réponse"],
      gain: "+15 à 25 % de devis signés",
      tools: ["HubSpot", "Gmail", "n8n"],
    },
    {
      category: "sales",
      industry: "Agence · marketing",
      title: "Prospection personnalisée à grande échelle",
      problem: "Écrire un premier message pertinent à chaque prospect prend un temps fou.",
      flow: ["Liste de prospects importée", "Recherche sur chaque entreprise et message sur mesure", "Envoi échelonné + suivi des réponses"],
      gain: "50 messages qualifiés / jour",
      tools: ["Google Sheets", "OpenAI", "Gmail"],
    },
    {
      category: "sales",
      industry: "Commerce en ligne",
      title: "Paniers abandonnés récupérés",
      problem: "Des visiteurs remplissent leur panier puis partent sans acheter.",
      flow: ["Panier abandonné détecté", "Courriel ou SMS personnalisé selon les produits", "Code promo si aucune réponse après 24 h"],
      gain: "5 à 15 % des paniers récupérés",
      tools: ["Shopify", "Stripe", "Claude"],
    },
    {
      category: "sales",
      industry: "Formation · coaching",
      title: "De l'appel découverte à la proposition",
      problem: "Après chaque appel, il faut tout résumer et rédiger une proposition à la main.",
      flow: ["Appel enregistré et transcrit", "Résumé des besoins et proposition rédigée", "Brouillon envoyé pour validation"],
      gain: "1 h gagnée par proposition",
      tools: ["Google Drive", "Claude", "Gmail"],
    },

    // --- Administration ---
    {
      category: "admin",
      industry: "Cabinet · services",
      title: "Courriels triés et classés automatiquement",
      problem: "La boîte de réception déborde : factures, demandes clients et pourriels se mélangent.",
      flow: ["Courriel reçu", "Classement par type et extraction des infos clés", "Étiquette, dossier et tâche créés"],
      gain: "30 à 45 min / jour",
      tools: ["Outlook", "OpenAI", "Trello"],
    },
    {
      category: "admin",
      industry: "PME · direction",
      title: "Rapport hebdomadaire généré seul",
      problem: "Chaque lundi, il faut compiler les chiffres de plusieurs outils dans un rapport.",
      flow: ["Données collectées dans vos outils", "Synthèse et faits marquants rédigés", "Rapport envoyé chaque lundi à 8 h"],
      gain: "2 à 3 h / semaine",
      tools: ["Google Sheets", "Stripe", "Claude"],
    },
    {
      category: "admin",
      industry: "Juridique · immobilier",
      title: "Contrats résumés et échéances suivies",
      problem: "Les dates de renouvellement et les clauses importantes sont noyées dans des PDF.",
      flow: ["Contrat déposé dans un dossier", "Résumé, clauses clés et dates extraites", "Rappel avant chaque échéance"],
      gain: "Aucune échéance manquée",
      tools: ["Google Drive", "Claude", "Google Calendar"],
    },

    // --- Opérations ---
    {
      category: "ops",
      industry: "Commerce · inventaire",
      title: "Alertes de stock et commandes fournisseurs",
      problem: "Les ruptures de stock sont découvertes trop tard, quand les clients ont déjà commandé.",
      flow: ["Niveau de stock vérifié chaque jour", "Seuil atteint : bon de commande préparé", "Validation en un clic dans Slack"],
      gain: "Ruptures de stock réduites",
      tools: ["Shopify", "Google Sheets", "Slack"],
    },
    {
      category: "ops",
      industry: "Équipe · gestion de projet",
      title: "Comptes rendus de réunion transformés en tâches",
      problem: "Les décisions prises en réunion se perdent et les suivis ne sont jamais assignés.",
      flow: ["Réunion transcrite", "Décisions et actions extraites", "Tâches créées et assignées avec échéances"],
      gain: "1 à 2 h / semaine par équipe",
      tools: ["Teams", "OpenAI", "Asana"],
    },
    {
      category: "ops",
      industry: "Création de contenu",
      title: "Un contenu, publié partout",
      problem: "Adapter chaque article ou vidéo pour chaque réseau prend des heures.",
      flow: ["Nouvel article ou vidéo publié", "Versions adaptées à chaque réseau", "Publications planifiées et suivies"],
      gain: "3 à 5 h / semaine",
      tools: ["WordPress", "Claude", "Notion"],
    },
  ],

  en: [
    // --- Customer support ---
    {
      category: "support",
      industry: "Restaurants · hospitality",
      title: "Bookings and questions handled 24/7",
      problem: "The phone rings during service and evening messages go unanswered until the next day.",
      flow: ["WhatsApp message or form received", "The agent checks availability and replies", "Booking confirmed in the calendar"],
      gain: "No missed messages",
      tools: ["WhatsApp", "Google Calendar", "Claude"],
    },
    {
      category: "support",
      industry: "Software · SaaS",
      title: "Support tickets triaged and pre-drafted",
      problem: "Every ticket lands in one queue: bugs, billing and simple questions all mixed together.",
      flow: ["Ticket or email received", "Sorted by topic and urgency, reply drafted", "Assigned to the right person in Slack"],
      gain: "First-response time ÷ 3",
      tools: ["Gmail", "Slack", "OpenAI"],
    },
    {
      category: "support",
      industry: "E-commerce",
      title: "Customer reviews analyzed and answered",
      problem: "Reviews pile up across platforms and unhappy customers wait for a reply.",
      flow: ["New review detected", "Tone analyzed and a fitting reply drafted", "Instant alert on negative reviews"],
      gain: "2 to 4 h / week",
      tools: ["Shopify", "Claude", "Slack"],
    },
    {
      category: "support",
      industry: "Professional services",
      title: "Smart FAQ connected to your documents",
      problem: "Clients ask questions whose answers are already in your guides and contracts.",
      flow: ["Question asked on the site or by email", "Search across your internal documents", "Sourced answer, or handoff to a human"],
      gain: "40 to 60% of questions resolved",
      tools: ["Notion", "Google Drive", "Claude"],
    },

    // --- Sales ---
    {
      category: "sales",
      industry: "B2B · services",
      title: "Quote follow-ups that never slip",
      problem: "Sent quotes get no follow-up and deals are lost for lack of a timely nudge.",
      flow: ["Quote sent and logged", "Personalized follow-ups on day 3 and day 7", "CRM record updated based on the reply"],
      gain: "+15 to 25% quotes signed",
      tools: ["HubSpot", "Gmail", "n8n"],
    },
    {
      category: "sales",
      industry: "Agency · marketing",
      title: "Personalized outreach at scale",
      problem: "Writing a relevant first message to every prospect takes forever.",
      flow: ["Prospect list imported", "Research on each company and a tailored message", "Staggered sending + reply tracking"],
      gain: "50 qualified messages / day",
      tools: ["Google Sheets", "OpenAI", "Gmail"],
    },
    {
      category: "sales",
      industry: "E-commerce",
      title: "Abandoned carts recovered",
      problem: "Visitors fill their cart, then leave without buying.",
      flow: ["Abandoned cart detected", "Personalized email or SMS based on the products", "Promo code if no reply after 24 h"],
      gain: "5 to 15% of carts recovered",
      tools: ["Shopify", "Stripe", "Claude"],
    },
    {
      category: "sales",
      industry: "Training · coaching",
      title: "From discovery call to proposal",
      problem: "After every call, you have to summarize everything and write a proposal by hand.",
      flow: ["Call recorded and transcribed", "Needs summarized and proposal drafted", "Draft sent to you for approval"],
      gain: "1 h saved per proposal",
      tools: ["Google Drive", "Claude", "Gmail"],
    },

    // --- Admin ---
    {
      category: "admin",
      industry: "Firm · services",
      title: "Emails sorted and filed automatically",
      problem: "The inbox overflows: invoices, client requests and spam all mixed together.",
      flow: ["Email received", "Sorted by type, key details extracted", "Label, folder and task created"],
      gain: "30 to 45 min / day",
      tools: ["Outlook", "OpenAI", "Trello"],
    },
    {
      category: "admin",
      industry: "SMB · management",
      title: "Weekly report that writes itself",
      problem: "Every Monday, numbers from several tools have to be compiled into a report.",
      flow: ["Data pulled from your tools", "Summary and highlights written", "Report sent every Monday at 8 a.m."],
      gain: "2 to 3 h / week",
      tools: ["Google Sheets", "Stripe", "Claude"],
    },
    {
      category: "admin",
      industry: "Legal · real estate",
      title: "Contracts summarized, deadlines tracked",
      problem: "Renewal dates and key clauses are buried in PDFs.",
      flow: ["Contract dropped in a folder", "Summary, key clauses and dates extracted", "Reminder before every deadline"],
      gain: "No missed deadlines",
      tools: ["Google Drive", "Claude", "Google Calendar"],
    },

    // --- Operations ---
    {
      category: "ops",
      industry: "Retail · inventory",
      title: "Stock alerts and supplier orders",
      problem: "Stockouts are discovered too late, after customers have already ordered.",
      flow: ["Stock levels checked daily", "Threshold reached: purchase order prepared", "One-click approval in Slack"],
      gain: "Fewer stockouts",
      tools: ["Shopify", "Google Sheets", "Slack"],
    },
    {
      category: "ops",
      industry: "Teams · project management",
      title: "Meeting notes turned into tasks",
      problem: "Decisions made in meetings get lost and follow-ups are never assigned.",
      flow: ["Meeting transcribed", "Decisions and action items extracted", "Tasks created and assigned with due dates"],
      gain: "1 to 2 h / week per team",
      tools: ["Teams", "OpenAI", "Asana"],
    },
    {
      category: "ops",
      industry: "Content creation",
      title: "One piece of content, published everywhere",
      problem: "Adapting every article or video for each network takes hours.",
      flow: ["New article or video published", "Versions adapted to each network", "Posts scheduled and tracked"],
      gain: "3 to 5 h / week",
      tools: ["WordPress", "Claude", "Notion"],
    },
  ],
};

// Labels for the "show more" button under the "All" filter.
export const casesUi = {
  fr: { showMore: "Voir plus d'exemples", showLess: "Voir moins", remaining: "{n} de plus" },
  en: { showMore: "Show more examples", showLess: "Show less", remaining: "{n} more" },
};
