/**
 * SLX SYSTEMS & AUTOMATION ENGINEERING — JAVASCRIPT CORE
 * Features:
 * 1. Instant Bilingual (EN/FR) Dictionary & UI Synchronizer
 * 2. Interactive Systems Showcase (The 5 Core Production Engines + Real n8n Canvas Images)
 * 3. Dynamic Real-Time ROI & Capital Simulator
 * 4. Fullscreen Workflow Screenshot Lightbox
 * 5. FAQ Accordion & Modal Event Handlers
 */

// ==========================================
// 1. BILINGUAL DICTIONARY (EN / FR)
// ==========================================
const translations = {
  en: {
    // Navigation
    nav_systems: "Production Engines",
    nav_pricing: "Pricing",
    nav_comparison: "Why SLX",
    nav_protocol: "14-Day Protocol",
    nav_about: "About",
    cta_header: "Book System Audit",

    // Hero
    hero_status: "HOSTING: LOCAL VPS (DOCKER) OR N8N CLOUD • 100% CODE OWNERSHIP",
    hero_title: "Enterprise-Grade Automation &<br><span class=\"text-gradient\">Autonomous Systems Engineering.</span>",
    hero_subtitle: "We architect, deploy, and maintain custom n8n automation pipelines and modern web applications for fast-growing businesses. Hosted locally on your private VPS or directly on n8n Cloud — selecting the optimal AI model for each specific task (Gemini 3.7 Pro, GPT-5, Claude 3.7).",
    hero_cta_primary: "Book a 30-Min Systems Audit",
    hero_cta_secondary: "Explore Live Architectures",

    // Technical Capabilities
    cap_1_title: "Flexible Hosting",
    cap_1_sub: "Local VPS (Docker) or n8n Cloud",
    cap_2_title: "Full Ownership",
    cap_2_sub: "100% JSON & Node Schemas Handover",
    cap_3_title: "Multi-LLM Engine",
    cap_3_sub: "Gemini 3.7 Pro, GPT-5, Claude 3.7",
    cap_4_title: "Web Development",
    cap_4_sub: "Web Apps with Trickle & Custom UI",

    // Systems Showcase Header
    systems_badge: "PRODUCTION-READY BLUEPRINTS",
    systems_title: "Battle-Tested Autonomous Engines",
    systems_desc: "Explore our pre-architected core workflow engines. Each system is custom-tailored, hardened against edge cases, and deployed directly onto your private infrastructure.",
    view_toggle_pipeline: "Pipeline Breakdown",
    view_toggle_canvas: "HD n8n Canvas Architecture",
    click_to_zoom: "Click to expand full-resolution architecture",

    // Engine Tabs
    tab_leadgen_title: "LeadGen Intent Radar",
    tab_agencyos_title: "AgencyOS Operations",
    tab_medflow_title: "MedFlow Health Engine",
    tab_restoflow_title: "RestoFlow Voice & Book",
    tab_zedprop_title: "ZedProp Real Estate",

    // Time Savings Estimator
    calc_badge: "TIME SAVINGS ESTIMATOR",
    calc_title: "How Much Time Could You Reclaim?",
    calc_desc: "A conservative estimate of the repetitive hours your team would stop spending on manual operations — based on real deployment averages, not marketing hype.",
    calc_lbl_industry: "Your Industry / Business Model",
    calc_opt_agency: "B2B Agency / Professional Services",
    calc_opt_saas: "SaaS & Tech Startups",
    calc_opt_healthcare: "Healthcare / Medical Clinics",
    calc_opt_hospitality: "Hospitality & Restaurant Groups",
    calc_opt_realestate: "Real Estate & Property Management",
    calc_lbl_team: "Core Operational Team Size",
    calc_lbl_hours: "Repetitive Task Hours / Person / Week",
    calc_hint_hours: "e.g. data entry, follow-up emails, copy-paste between tools, manual reports.",
    calc_res_header: "CONSERVATIVE ESTIMATE — 35% AUTOMATION COVERAGE",
    calc_res_cap_sub: "Estimated Hours Freed Per Year (conservative)",
    calc_kpi_hours: "Equiv. Labor Cost (€19/hr avg.)",
    calc_kpi_payback: "Typical Payback Window",
    calc_kpi_efficiency: "Ops Capacity Freed",
    calc_kpi_loss: "System Runs Without You",
    calc_disclaimer: "Conservative projection based on 35% task-automation coverage. Results vary by workflow complexity. No guarantees implied.",
    calc_cta_btn: "Get a Precise Estimate for My Business",

    // Comparison
    comp_badge: "ENGINEERING BENCHMARK",
    comp_title: "Why High-Growth Companies Choose SLX",
    comp_desc: "Most businesses oscillate between fragile DIY No-Code templates and overpriced software builds. SLX delivers sovereign, hardened systems engineering.",
    comp_th_feature: "System Attribute",
    comp_th_nocode: "DIY Zapier / Amateur Agency",
    comp_th_inhouse: "In-House Dev Hire",
    comp_row1_title: "Architecture Robustness",
    comp_row1_slx: "n8n Self-Hosted, Webhooks, Exponential Retries",
    comp_row1_nocode: "Linear triggers, break without logs",
    comp_row1_inhouse: "High code complexity, hard to maintain",
    comp_row2_title: "Multi-LLM Intelligence",
    comp_row2_slx: "Task-optimal model selection — Gemini 3.7 Pro, GPT-5, Claude 3.7",
    comp_row2_nocode: "Single generic prompt or simple wrapper",
    comp_row2_inhouse: "Takes months to benchmark & prompt tune",
    comp_row3_title: "Data Sovereignty & Privacy",
    comp_row3_slx: "100% on your VPC/Servers (GDPR/HIPAA Ready)",
    comp_row3_nocode: "Stored across 3rd party SaaS clouds",
    comp_row3_inhouse: "Private, but costly infrastructure",
    comp_row4_title: "Time to First Live Run",
    comp_row4_slx: "< 14 Days Guaranteed",
    comp_row4_nocode: "Quick, but constantly fails under load",
    comp_row4_inhouse: "3 to 6 Months recruiting + ramp up",
    comp_row5_title: "Cost Structure",
    comp_row5_slx: "Fixed sprint investment, zero task-tax",
    comp_row5_nocode: "Exponential Zapier task billing",
    comp_row5_inhouse: "$120k+/yr salary + benefits + overhead",

    // 14-Day Protocol
    proto_badge: "SYSTEMATIC EXECUTION",
    proto_title: "The 14-Day Deployment Protocol",
    proto_desc: "A battle-tested engineering sprint that takes your operations from friction analysis to fully autonomous execution in two weeks.",
    step1_time: "DAYS 01 – 03",
    step1_title: "Friction Audit & Technical Schema",
    step1_desc: "We dissect your existing tech stack, trace data pathways, identify highest-friction bottlenecks, and map the complete node-level architectural diagram.",
    step1_deliv: "Deliverable: System Architecture Spec & Data Contract",
    step2_time: "DAYS 04 – 08",
    step2_title: "Engine Build & Multi-LLM Orchestration",
    step2_desc: "We construct your custom n8n workflows, configure API webhooks, integrate the most effective reasoning model for each task (Gemini 3.7 Pro, GPT-5, or Claude 3.7 Sonnet), and connect your CRMs and databases.",
    step2_deliv: "Deliverable: Functional Staging Pipeline with Test Payloads",
    step3_time: "DAYS 09 – 11",
    step3_title: "Edge-Case Hardening & Self-Healing",
    step3_desc: "We perform rigorous chaos testing: simulating API downtime, malformed payloads, rate-limit spikes, and setting up automated Slack / Discord health alerts.",
    step3_deliv: "Deliverable: 99.8% SLA Hardened Failover Protocols",
    step4_time: "DAYS 12 – 14",
    step4_title: "Production Cutover & Team Handover",
    step4_desc: "Live deployment to your private server infrastructure. Video walkthroughs, documentation schemas, and interactive handover session with your key team members.",
    step4_deliv: "Deliverable: Full Code Ownership & Operational Autonomy",

    // Stack & FAQ
    stack_badge: "ENTERPRISE CONNECTIVITY",
    stack_title: "Universal Stack Compatibility",
    stack_desc: "We integrate natively with your existing tooling ecosystem without disrupting ongoing operations.",
    faq_badge: "CLEAR ANSWERS",
    faq_title: "Frequently Answered Questions",
    faq_q1: "Where are the workflows hosted — Local VPS or n8n Cloud?",
    faq_a1: "You have complete freedom. We can deploy your n8n pipelines locally on your private VPS (via Docker) for 100% data sovereignty and zero task charges, or set them up directly on n8n Cloud for instant managed hosting. We guide you toward the best option for your security and scaling needs.",
    faq_q2: "What is the difference between a simple AI chatbot and an SLX Autonomous System?",
    faq_a2: "A simple chatbot only generates conversational text. An SLX Autonomous System executes real-world business actions: it validates credentials, pulls live records from databases, scores lead intent using multi-LLM reasoning, generates and sends legal contracts via DocuSign, triggers payment webhooks, and updates your CRM automatically.",
    faq_q3: "Do we own the workflows after the 14-day deployment?",
    faq_a3: "Yes, 100%. All JSON schemas, custom node code, webhook endpoints, and documentation are handed over directly to you. You are never locked into proprietary subscription cages.",
    faq_q4: "How do you handle maintenance and edge-case errors?",
    faq_a4: "Every workflow includes built-in dead-letter queues, automated retry loops, and direct Slack / Email alert triggers for malformed payloads. We also provide dedicated SLA ongoing retainer support for continuous optimization and monitoring.",

    // Pricing
    pricing_badge: "TRANSPARENT PRICING",
    pricing_title: "Simple, Competitive Rates",
    pricing_desc: "No retainers forced upfront. No opaque agency margins. You pay for a defined scope of work — and you own everything when it's done.",
    tier1_name: "Flow Sprint",
    tier1_cycle: "one-time · delivered in 5–7 days",
    tier1_desc: "A single, focused automation flow for one specific repetitive task.",
    tier1_f1: "1 trigger → action chain (up to 20 nodes)",
    tier1_f2: "1 API integration (Notion, Airtable, Gmail, etc.)",
    tier1_f3: "Error handling & basic alerting",
    tier1_f4: "Full JSON schema handover",
    tier1_f5: "1 revision round",
    tier2_popular: "MOST REQUESTED",
    tier2_name: "System Build",
    tier2_cycle: "one-time · delivered in 10–14 days",
    tier2_desc: "A full custom automation engine for one complete business process or vertical.",
    tier2_f1: "Complete workflow engine (up to 60 nodes)",
    tier2_f2: "Multi-step logic with AI integration (LLM)",
    tier2_f3: "Up to 4 API integrations",
    tier2_f4: "Self-healing error loops & dead-letter queues",
    tier2_f5: "30-min video walkthrough handover",
    tier2_f6: "2 revision rounds",
    tier3_name: "Full Stack Engine",
    tier3_cycle: "one-time · custom timeline",
    tier3_desc: "A production-grade multi-module system like the architectures showcased above.",
    tier3_f1: "100+ node multi-module architecture",
    tier3_f2: "Multi-LLM orchestration — best model per task",
    tier3_f3: "Unlimited API integrations",
    tier3_f4: "Human-in-the-loop approval flows",
    tier3_f5: "Full production deployment & monitoring",
    tier3_f6: "30-day post-launch support window",
    tier_cta: "Get Started",
    tier_cta_featured: "Get System Build",
    custom_title: "Need something specific to your business?",
    custom_desc: "Every business has a unique operational structure. If none of the above fits, we scope a custom architecture from scratch — exactly around your workflows, your data sources, and your team's way of working. No predefined templates, no forced fit.",
    custom_cta: "Tell Me What You Need",
    pricing_footnote: "Optional ongoing maintenance retainer available from <strong>€149/month</strong> — monitoring, updates, and priority iteration support.",

    // About
    about_badge: "ENGINEERING & ARCHITECTURE",
    about_name: "Systems, Web & Automation Engineer",
    about_bio: "Engineering background in computer systems, web development, and applied automation. Specialized in building autonomous n8n workflow engines (hosted locally on your VPS or directly on n8n Cloud) and custom web applications (using platforms like Trickle and modern web stacks) that connect cutting-edge AI models to real business operations. I work directly with clients — no account managers, no middlemen.",

    // Final CTA & Footer
    final_badge: "LIMITED CLIENT INTAKE",
    final_title: "Ready to Eliminate Operational Drag?",
    final_desc: "Book a 30-minute technical discovery audit. We will analyze your workflows and map an actionable automation blueprint for your business.",
    final_cta_btn: "Schedule 30-Min Systems Audit",
    final_guarantee: "Strictly confidential — Zero sales fluff — Direct engineering",
    footer_tagline: "Enterprise Systems & Autonomous Automation Engineering.",
    footer_h_systems: "Engines",
    footer_h_company: "Company",
    footer_h_connect: "Connect",
    footer_sys_live: "Systems Operational Worldwide",

    // Modal
    modal_badge: "30-MIN TECHNICAL AUDIT",
    modal_title: "Request Systems Architecture Audit",
    modal_desc: "Tell us about your current bottlenecks. We prepare a live schema breakdown specifically for your business model prior to our call.",
    modal_lbl_name: "Full Name *",
    modal_lbl_email: "Work Email *",
    modal_lbl_company: "Company / Website *",
    modal_lbl_target: "Target Area for Automation *",
    modal_opt_leadgen: "Sales & Outbound AI SDR (LeadGen)",
    modal_opt_agencyos: "Client Onboarding & Operations (AgencyOS)",
    modal_opt_healthcare: "Healthcare / Practice Ops (MedFlow)",
    modal_opt_hospitality: "Voice AI & Reservations (RestoFlow)",
    modal_opt_proptech: "Property Management & Real Estate (ZedProp)",
    modal_opt_custom: "Custom Complex n8n Architecture",
    modal_lbl_details: "Current Biggest Operational Friction (Optional)",
    modal_submit_btn: "Confirm & Pick Call Slot",
    modal_success_title: "Audit Request Logged!",
    modal_success_desc: "Your technical profile is saved. You can pick your preferred 30-min call slot directly on Cal.com, or reach out immediately on WhatsApp.",
    modal_open_cal: "Pick Call Slot on Cal.com"
  },

  fr: {
    // Navigation
    nav_systems: "Moteurs en Production",
    nav_pricing: "Tarifs",
    nav_comparison: "Pourquoi SLX",
    nav_protocol: "Protocole 14 Jours",
    nav_about: "À Propos",
    cta_header: "Réserver un Audit",

    // Hero
    hero_status: "HÉBERGEMENT : EN LOCAL (VPS DOCKER) OU SUR N8N CLOUD • 100% PROPRIÉTAIRE",
    hero_title: "Automatisation d'Entreprise &<br><span class=\"text-gradient\">Ingénierie de Systèmes Autonomes.</span>",
    hero_subtitle: "Nous concevons, déployons et maintenons vos pipelines d'automatisation n8n et vos applications web sur-mesure. Hébergement en local sur votre VPS ou directement sur n8n Cloud — en sélectionnant le meilleur modèle IA pour chaque tâche (Gemini 3.7 Pro, GPT-5, Claude 3.7).",
    hero_cta_primary: "Réserver un Audit Technique (30 min)",
    hero_cta_secondary: "Explorer les Architectures",

    // Technical Capabilities
    cap_1_title: "Hébergement Flexible",
    cap_1_sub: "VPS Local (Docker) ou n8n Cloud",
    cap_2_title: "Propriété Totale",
    cap_2_sub: "100% Schémas JSON & Nodes Remis",
    cap_3_title: "Moteur Multi-LLM",
    cap_3_sub: "Gemini 3.7 Pro, GPT-5, Claude 3.7",
    cap_4_title: "Développement Web",
    cap_4_sub: "Apps Web avec Trickle & UI Sur-Mesure",

    // Systems Showcase Header
    systems_badge: "ARCHITECTURES VÉRIFIÉES",
    systems_title: "Moteurs Autonomes Éprouvés sur le Terrain",
    systems_desc: "Explorez nos moteurs d'automatisation pré-architecturés. Chaque système est durci contre les pannes, adapté sur-mesure et déployé sur vos serveurs privés.",
    view_toggle_pipeline: "Découpage du Pipeline",
    view_toggle_canvas: "Architecture Canvas n8n HD",
    click_to_zoom: "Cliquez pour agrandir l'architecture haute résolution",

    // Engine Tabs
    tab_leadgen_title: "LeadGen Radar d'Intention",
    tab_agencyos_title: "AgencyOS Opérations",
    tab_medflow_title: "MedFlow Santé & Clinique",
    tab_restoflow_title: "RestoFlow Voix & Résas",
    tab_zedprop_title: "ZedProp Immo & Baux",

    // Estimateur de Temps
    calc_badge: "ESTIMATEUR DE TEMPS",
    calc_title: "Combien d'Heures Pourriez-Vous Récupérer ?",
    calc_desc: "Une estimation conservative des heures répétitives que votre équipe cesserait de passer manuellement — basée sur des moyennes réelles de déploiement, pas sur du marketing.",
    calc_lbl_industry: "Votre Secteur / Modèle d'Affaires",
    calc_opt_agency: "Agence B2B / Services Professionnels",
    calc_opt_saas: "SaaS & Startups Tech",
    calc_opt_healthcare: "Santé / Cabinets & Cliniques",
    calc_opt_hospitality: "Restauration & Hôtellerie",
    calc_opt_realestate: "Immobilier & Gestion Locative",
    calc_lbl_team: "Taille de l'Équipe Opérationnelle",
    calc_lbl_hours: "Heures de Tâches Répétitives / Pers. / Semaine",
    calc_hint_hours: "Ex : saisie manuelle, relances email, copier-coller entre outils, rapports.",
    calc_res_header: "ESTIMATION CONSERVATIVE — COUVERTURE 35% D'AUTOMATISATION",
    calc_res_cap_sub: "Heures Libérées par An (estimation conservative)",
    calc_kpi_hours: "Équiv. Coût Salarial (19 €/h moy.)",
    calc_kpi_payback: "Retour sur Investissement Typique",
    calc_kpi_efficiency: "Capacité Opérationnelle Libérée",
    calc_kpi_loss: "Système Tourne Sans Vous",
    calc_disclaimer: "Projection conservative basée sur 35% de couverture d'automatisation. Les résultats varient selon la complexité. Aucune garantie implicite.",
    calc_cta_btn: "Obtenir une Estimation Précise pour Mon Activité",

    // Comparison
    comp_badge: "BENCHMARK TECHNIQUE",
    comp_title: "Pourquoi les Entreprises Choisissent SLX",
    comp_desc: "La majorité des entreprises hésitent entre des templates Zapier fragiles et des développements internes coûteux. SLX livre une ingénierie de systèmes souverains et robustes.",
    comp_th_feature: "Caractéristique du Système",
    comp_th_nocode: "Zapier Bricolé / Agence Amateure",
    comp_th_inhouse: "Recrutement Dev Interne",
    comp_row1_title: "Robustesse d'Architecture",
    comp_row1_slx: "n8n Auto-Hébergé, Webhooks, Retries exponentiels",
    comp_row1_nocode: "Triggers linéaires qui cassent sans logs",
    comp_row1_inhouse: "Forte complexité de code, maintenance lourde",
    comp_row2_title: "Intelligence Multi-LLM",
    comp_row2_slx: "Sélection du meilleur modèle selon la tâche — Gemini 3.7 Pro, GPT-5, Claude 3.7",
    comp_row2_nocode: "Prompt générique ChatGPT basique sans sélection de modèle",
    comp_row2_inhouse: "Des mois de tests et de réglage de prompts",
    comp_row3_title: "Souveraineté des Données & RGPD",
    comp_row3_slx: "Hébergement en local sur votre VPS (Docker) ou sur n8n Cloud au choix",
    comp_row3_nocode: "Données dispersées sur des clouds tiers",
    comp_row3_inhouse: "Privé, mais infrastructure coûteuse",
    comp_row4_title: "Délai de Mise en Production",
    comp_row4_slx: "< 14 Jours Garantis",
    comp_row4_nocode: "Rapide mais plante dès la montée en charge",
    comp_row4_inhouse: "3 à 6 mois de recrutement et de montée en compétences",
    comp_row5_title: "Modèle de Coût",
    comp_row5_slx: "Forfait sprint fixe, zéro taxe par tâche",
    comp_row5_nocode: "Facturation explosive par tâche Zapier",
    comp_row5_inhouse: "60k€ - 100k€/an salaire + charges + overhead",

    // 14-Day Protocol
    proto_badge: "EXÉCUTION RIGOUREUSE",
    proto_title: "Le Protocole de Déploiement en 14 Jours",
    proto_desc: "Un sprint d'ingénierie qui fait passer vos opérations de l'analyse des frictions à l'autonomie totale en deux semaines chrono.",
    step1_time: "JOURS 01 – 03",
    step1_title: "Audit des Frictions & Schéma Technique",
    step1_desc: "Nous analysons votre stack, traçons les flux de données, identifions les goulots d'étranglement et concevons l'architecture détaillée au niveau node.",
    step1_deliv: "Livrable : Spécification d'Architecture & Contrat de Données",
    step2_time: "JOURS 04 – 08",
    step2_title: "Construction du Moteur & Orchestration Multi-LLM",
    step2_desc: "Nous assemblons vos workflows n8n, configurons les webhooks API, intégrons le modèle le plus adapté à chaque tâche (Gemini 3.7 Pro, GPT-5 ou Claude 3.7 Sonnet) et lions vos bases de données.",
    step2_deliv: "Livrable : Pipeline Staging Fonctionnel avec Payloads de Test",
    step3_time: "JOURS 09 – 11",
    step3_title: "Durcissement Cas Limites & Auto-Guérison",
    step3_desc: "Tests de chaos poussés : simulation de pannes API, charges extrêmes, rate-limits et alertes de monitoring instantanées sur Slack / Discord.",
    step3_deliv: "Livrable : Protocoles de Reprise et SLA 99.8% Validés",
    step4_time: "JOURS 12 – 14",
    step4_title: "Bascule en Production & Passation Équipe",
    step4_desc: "Déploiement sur votre infrastructure privée. Vidéos explicatives, schémas documentés et session de transfert en direct avec vos équipes clés.",
    step4_deliv: "Livrable : Propriété 100% du Code & Autonomie Totale",

    // Stack & FAQ
    stack_badge: "CONNECTIVITÉ UNIVERSELLE",
    stack_title: "Compatibilité Universelle avec vos Outils",
    stack_desc: "Nous nous intégrons directement dans votre écosystème logiciel sans perturber vos opérations quotidiennes.",
    faq_badge: "RÉPONSES DIRECTES",
    faq_title: "Questions Fréquemment Posées",
    faq_q1: "Où sont hébergés les workflows — VPS Local ou n8n Cloud ?",
    faq_a1: "Vous avez le choix total. Nous pouvons déployer vos pipelines n8n en local sur votre propre serveur VPS (via Docker) pour une souveraineté maximale et aucun frais par tâche, ou les installer directement sur n8n Cloud pour un hébergement clé en main. Nous vous conseillons selon vos besoins.",
    faq_q2: "Quelle différence entre un simple chatbot IA et un Système Autonome SLX ?",
    faq_a2: "Un chatbot se contente d'écrire du texte. Un Système Autonome SLX réalise des actions réelles : il vérifie des données, interroge vos bases, qualifie des leads avec du raisonnement multi-LLM, génère des contrats DocuSign, déclenche des paiements Stripe et synchronise votre CRM en temps réel.",
    faq_q3: "Sommes-nous 100% propriétaires des workflows après les 14 jours ?",
    faq_a3: "Oui, à 100%. Tous les schémas JSON, le code des nodes personnalisés, les webhooks et la documentation vous sont intégralement remis. Vous n'êtes prisonnier d'aucun abonnement propriétaire.",
    faq_q4: "Comment gérez-vous la maintenance et les erreurs imprévues ?",
    faq_a4: "Chaque workflow intègre des files d'attente sécurisées (dead-letter queues), des boucles de réessai automatique et des alertes immédiates sur Slack ou email en cas de payload inattendu. Nous proposons également un support SLA continu.",

    // Pricing
    pricing_badge: "TARIFICATION TRANSPARENTE",
    pricing_title: "Tarifs Simples et Compétitifs",
    pricing_desc: "Aucun retainer imposé. Aucune marge d'agence opaque. Vous payez un périmètre défini — et vous possédez tout à la livraison.",
    tier1_name: "Flow Sprint",
    tier1_cycle: "unique · livré en 5–7 jours",
    tier1_desc: "Un flux d'automatisation ciblé pour une tâche répétitive spécifique.",
    tier1_f1: "1 déclencheur → chaîne d'action (jusqu'à 20 nodes)",
    tier1_f2: "1 intégration API (Notion, Airtable, Gmail, etc.)",
    tier1_f3: "Gestion d'erreurs & alertes basiques",
    tier1_f4: "Remise complète du schéma JSON",
    tier1_f5: "1 tour de révision",
    tier2_popular: "LE PLUS DEMANDÉ",
    tier2_name: "System Build",
    tier2_cycle: "unique · livré en 10–14 jours",
    tier2_desc: "Un moteur d'automatisation complet pour un processus métier ou une verticale.",
    tier2_f1: "Moteur workflow complet (jusqu'à 60 nodes)",
    tier2_f2: "Logique multi-étapes avec intégration IA (LLM)",
    tier2_f3: "Jusqu'à 4 intégrations API",
    tier2_f4: "Boucles auto-correctrices & dead-letter queues",
    tier2_f5: "Passation vidéo de 30 min",
    tier2_f6: "2 tours de révision",
    tier3_name: "Full Stack Engine",
    tier3_cycle: "unique · calendrier sur mesure",
    tier3_desc: "Un système multi-modules de qualité production comme les architectures montrées ci-dessus.",
    tier3_f1: "Architecture multi-modules 100+ nodes",
    tier3_f2: "Orchestration Multi-LLM — meilleur modèle selon la tâche",
    tier3_f3: "Intégrations API illimitées",
    tier3_f4: "Flux d'approbation Human-in-the-loop",
    tier3_f5: "Déploiement production & monitoring inclus",
    tier3_f6: "30 jours de support post-lancement",
    tier_cta: "Démarrer",
    tier_cta_featured: "Obtenir un System Build",
    custom_title: "Besoin de quelque chose de spécifique à votre activité ?",
    custom_desc: "Chaque entreprise a une structure opérationnelle unique. Si aucun des forfaits ne correspond, nous concevons une architecture sur-mesure — exactement autour de vos flux, vos données et votre façon de travailler. Aucun template imposé.",
    custom_cta: "Décrivez-moi Votre Besoin",
    pricing_footnote: "Retainer de maintenance optionnel disponible à partir de <strong>149 €/mois</strong> — suivi, mises à jour et support prioritaire.",

    // About
    about_badge: "INGÉNIERIE & ARCHITECTURE",
    about_name: "Ingénieur Systèmes, Web & Automatisation",
    about_bio: "Formation d'ingénieur en informatique, développement web et automatisation appliquée. Spécialisé dans la création de moteurs de workflows n8n autonomes (hébergés en local sur votre VPS ou sur n8n Cloud) et la réalisation d'applications web sur-mesure (avec des outils comme Trickle et les technologies web modernes). Je travaille directement avec vous — aucun intermédiaire.",

    // Final CTA & Footer
    final_badge: "PLACES CLIENTS LIMITÉES",
    final_title: "Prêt à Éliminer vos Frictions Opérationnelles ?",
    final_desc: "Réservez un audit technique de 30 minutes. Nous analyserons vos processus et concevrons un plan d'automatisation actionnable pour votre entreprise.",
    final_cta_btn: "Planifier l'Audit Technique (30 min)",
    final_guarantee: "Strictement confidentiel — Sans discours commercial — Ingénierie directe",
    footer_tagline: "Ingénierie de Systèmes d'Entreprise & Automatisation Autonome.",
    footer_h_systems: "Moteurs",
    footer_h_company: "Entreprise",
    footer_h_connect: "Contact",
    footer_sys_live: "Systèmes Opérationnels Mondialement",

    // Modal
    modal_badge: "AUDIT TECHNIQUE 30 MIN",
    modal_title: "Demander un Audit d'Architecture",
    modal_desc: "Décrivez vos goulots d'étranglement. Nous préparerons un schéma architectural personnalisé pour votre entreprise avant notre échange.",
    modal_lbl_name: "Nom & Prénom *",
    modal_lbl_email: "Email Professionnel *",
    modal_lbl_company: "Entreprise / Site Web *",
    modal_lbl_target: "Domaine Prioritaire à Automatiser *",
    modal_opt_leadgen: "Ventes & AI SDR Outbound (LeadGen)",
    modal_opt_agencyos: "Onboarding Client & Opérations (AgencyOS)",
    modal_opt_healthcare: "Santé & Gestion de Cabinet (MedFlow)",
    modal_opt_hospitality: "Agent Vocal IA & Réservations (RestoFlow)",
    modal_opt_proptech: "Gestion Locative & Immobilier (ZedProp)",
    modal_opt_custom: "Architecture n8n Complexe Sur-Mesure",
    modal_lbl_details: "Votre Plus Grosse Friction Actuelle (Optionnel)",
    modal_submit_btn: "Confirmer & Choisir le Créneau",
    modal_success_title: "Demande d'Audit Enregistrée !",
    modal_success_desc: "Votre profil technique est validé. Vous pouvez choisir votre créneau de 30 min directement sur Cal.com, ou nous contacter immédiatement sur WhatsApp.",
    modal_open_cal: "Choisir un créneau sur Cal.com"
  }
};

// ==========================================
// 2. PRODUCTION ENGINES REPOSITORY DATA & IMAGES
// ==========================================
const enginesData = {
  leadgen: {
    code: "SYS-01",
    tag: "AI SDR & OUTBOUND",
    nodesCount: "95+ Nodes",
    images: {
      full: "assets/workflows/leadgen/canvas-full.png",
      gallery: [
        { label: "Full Radar Canvas", src: "assets/workflows/leadgen/canvas-full.png" },
        { label: "Signal Ingestion", src: "assets/workflows/leadgen/canvas-part1.png" },
        { label: "Multi-LLM Intent", src: "assets/workflows/leadgen/canvas-part2.png" },
        { label: "Pitch Generator", src: "assets/workflows/leadgen/canvas-part3.png" },
        { label: "Dispatcher & CRM", src: "assets/workflows/leadgen/canvas-part4.png" }
      ]
    },
    title_en: "Multi-LLM Intent Radar & Autonomous Outreach Engine",
    title_fr: "Radar d'Intention Multi-LLM & Moteur d'Outreach Autonome",
    desc_en: "A precision pipeline that continuously monitors intent signals, scrapes verified decision-makers via Apollo API, scores buying readiness using the best reasoning model for the task, and drafts hyper-personalized multi-touch outreach sequences.",
    desc_fr: "Un pipeline de précision qui surveille les signaux d'achat, enrichit les décideurs vérifiés via l'API Apollo, évalue l'intention d'achat avec le modèle de raisonnement le plus adapté, et rédige des séquences d'outreach ultra-personnalisées.",
    specs: [
      { label_en: "Average Lead Scoring Time", label_fr: "Temps de Scoring par Lead", val: "1.4 seconds" },
      { label_en: "Email Deliverability SLA", label_fr: "Taux de Délivrabilité", val: "> 98.6%" },
      { label_en: "LLM Reasoning Stack", label_fr: "Stack de Raisonnement", val: "Best model per task" },
      { label_en: "Data Retention", label_fr: "Rétention des Données", val: "Self-Hosted Private DB" }
    ],
    stack: ["n8n Engine", "Apollo.io API", "Gemini 3.7 Pro", "GPT-5 (Latest)", "Claude 3.7 Sonnet", "Airtable"],
    nodes: [
      { num: "01", name_en: "Webhook / Scheduled Lead Ingestion", name_fr: "Ingestion Webhook / Programmée", tech: "Apollo API" },
      { num: "02", name_en: "Multi-Source Profile Enrichment", name_fr: "Enrichissement Multi-Sources", tech: "Data Scraper" },
      { num: "03", name_en: "Multi-LLM Intent & Fit Evaluation", name_fr: "Évaluation d'Intention Multi-LLM", tech: "Gemini 3.7 Pro / GPT-5" },
      { num: "04", name_en: "Context-Aware Pitch Generation", name_fr: "Génération de Pitch Contextuel", tech: "Best model for copy" },
      { num: "05", name_en: "Smart Dispatch & CRM Sync", name_fr: "Envoi Intelligent & Sync CRM", tech: "HubSpot / Slack" }
    ]
  },

  agencyos: {
    code: "SYS-02",
    tag: "AGENCY OPERATING SYSTEM",
    nodesCount: "155+ Nodes",
    images: {
      full: "assets/workflows/agencyos/canvas-full.png",
      gallery: [
        { label: "Full 12-Module Canvas", src: "assets/workflows/agencyos/canvas-full.png" },
        { label: "Intake & Scoping", src: "assets/workflows/agencyos/canvas-part1.png" },
        { label: "Proposal & Invoicing", src: "assets/workflows/agencyos/canvas-part2.png" },
        { label: "Pulse & Provisioning", src: "assets/workflows/agencyos/canvas-part3.png" }
      ]
    },
    title_en: "12-Module End-to-End Agency Operations Engine",
    title_fr: "Moteur d'Opérations d'Agence End-to-End (12 Modules)",
    desc_en: "The complete backbone for high-volume digital agencies. Automates the full lifecycle: proposal generation, DocuSign contract signing, Stripe dynamic invoicing, client portal provisioning, and real-time Slack pulse alerts.",
    desc_fr: "L'épine dorsale complète pour agences à fort volume. Automatise tout le cycle : génération de devis, signature DocuSign, facturation dynamique Stripe, onboarding client instantané et alertes de pulse sur Slack.",
    specs: [
      { label_en: "Client Onboarding Duration", label_fr: "Durée d'Onboarding Client", val: "< 45 seconds" },
      { label_en: "Contract-to-Payment Latency", label_fr: "Délai Signature-Paiement", val: "Instant Webhook" },
      { label_en: "Error Recovery Loops", label_fr: "Boucles de Reprise d'Erreur", val: "Automated Failover" },
      { label_en: "Operations Scale", label_fr: "Capacité Opérationnelle", val: "Unlimited Clients" }
    ],
    stack: ["n8n Core", "Stripe Connect", "DocuSign eSign", "Airtable Enterprise", "Slack Webhooks", "Gemini 3.7 Pro"],
    nodes: [
      { num: "01", name_en: "Client Intake & Scoping Ingestion", name_fr: "Ingestion Formulaire & Périmètre", tech: "Typeform / Webhook" },
      { num: "02", name_en: "Automated Proposal & Rate Engine", name_fr: "Générateur de Devis & Tarification", tech: "OpenAI JSON Schema" },
      { num: "03", name_en: "DocuSign Envelope Dispatch", name_fr: "Envoi Sécurisé Contrat DocuSign", tech: "DocuSign REST" },
      { num: "04", name_en: "Stripe Deposit & Subscription Init", name_fr: "Création Facturation & Acompte", tech: "Stripe API" },
      { num: "05", name_en: "Workspace & Slack Channel Provisioning", name_fr: "Création Workspace & Channel Slack", tech: "Slack / Notion" }
    ]
  },

  medflow: {
    code: "SYS-03",
    tag: "HEALTHCARE & CLINIC OPS",
    nodesCount: "120+ Nodes",
    images: {
      full: "assets/workflows/medflow/canvas-full.png",
      gallery: [
        { label: "Complete MedFlow Architecture", src: "assets/workflows/medflow/canvas-full.png" },
        { label: "High-Level Overview", src: "assets/workflows/medflow/overview.png" },
        { label: "Insurance Validation Flow", src: "assets/workflows/medflow/canvas-zoom-1.png" },
        { label: "Twilio & EHR Dispatch", src: "assets/workflows/medflow/canvas-zoom-2.png" }
      ]
    },
    title_en: "Autonomous Practice & Clinical Operations Engine",
    title_fr: "Moteur Opérationnel Autonome pour Cabinets & Cliniques",
    desc_en: "Built for medical clinics and healthcare groups. Validates real-time patient insurance coverage via Availity, synchronizes EHR appointments, dispatches 2-way SMS verification via Twilio, and ensures strict HIPAA data segregation.",
    desc_fr: "Conçu pour cliniques et cabinets médicaux. Vérification en temps réel des couvertures d'assurance via Availity, synchronisation des plannings EHR, rappels SMS bidirectionnels via Twilio et isolation stricte des données de santé.",
    specs: [
      { label_en: "Insurance Verification Speed", label_fr: "Vérification Assurance", val: "< 3 seconds" },
      { label_en: "No-Show Reduction Rate", label_fr: "Baisse des Rendez-vous Manqués", val: "-42% Average" },
      { label_en: "Compliance Standard", label_fr: "Standard de Conformité", val: "HIPAA / GDPR Ready" },
      { label_en: "EHR Sync Accuracy", label_fr: "Précision Synchronisation EHR", val: "100% Idempotent" }
    ],
    stack: ["n8n Health Engine", "Availity EDI API", "Twilio SMS", "DocuSign", "Encrypted Postgres", "OpenAI"],
    nodes: [
      { num: "01", name_en: "Patient Pre-Registration Webhook", name_fr: "Webhook Pré-Enregistrement Patient", tech: "Secure Portal" },
      { num: "02", name_en: "Availity Insurance Eligibility Check", name_fr: "Vérification Éligibilité Availity", tech: "Availity EDI 270/271" },
      { num: "03", name_en: "EHR Calendar Slot Allocation", name_fr: "Attribution Créneau Dossier EHR", tech: "FHIR / REST" },
      { num: "04", name_en: "2-Way SMS Confirmation Flow", name_fr: "Flux SMS Bidirectionnel Twilio", tech: "Twilio API" },
      { num: "05", name_en: "Medical Intake Document Archive", name_fr: "Archivage Sécurisé Documents", tech: "Encrypted Storage" }
    ]
  },

  restoflow: {
    code: "SYS-04",
    tag: "HOSPITALITY & VOICE AI",
    nodesCount: "100+ Nodes",
    images: {
      full: "assets/workflows/restoflow/overview.png",
      gallery: [
        { label: "RestoFlow Overview", src: "assets/workflows/restoflow/overview.png" },
        { label: "Voice Telephony Agent", src: "assets/workflows/restoflow/canvas-part1.png" },
        { label: "POS Capacity Engine", src: "assets/workflows/restoflow/canvas-part2.png" },
        { label: "WhatsApp Messaging Flow", src: "assets/workflows/restoflow/canvas-part3.png" }
      ]
    },
    title_en: "Voice AI & WhatsApp Multi-Location Restaurant Engine",
    title_fr: "Moteur Vocal IA & WhatsApp pour Groupes de Restauration",
    desc_en: "Eliminates missed phone bookings during peak service hours. Vapi.ai voice agents handle incoming calls with human latency, verify real-time table availability, confirm via WhatsApp Cloud API, and alert managers in Slack.",
    desc_fr: "Élimine les appels manqués en plein service. Des agents vocaux IA Vapi.ai répondent avec une latence ultra-faible, vérifient les tables en temps réel, confirment par WhatsApp Cloud API et alertent l'équipe sur Slack.",
    specs: [
      { label_en: "Voice Agent Response Latency", label_fr: "Latence Réponse Vocale", val: "< 550ms" },
      { label_en: "Phone Call Handling Capacity", label_fr: "Capacité d'Appels Simultanés", val: "50+ Lines" },
      { label_en: "No-Show Prevention Flow", label_fr: "Flux Anti-No-Show", val: "WhatsApp Dynamic Reminders" },
      { label_en: "Operating Schedule", label_fr: "Disponibilité", val: "24/7/365 Unattended" }
    ],
    stack: ["Vapi.ai Voice", "WhatsApp Cloud API", "n8n Hospitality", "Twilio SIP", "Airtable POS", "Slack"],
    nodes: [
      { num: "01", name_en: "Inbound Call Telephony Hook", name_fr: "Interception Téléphonique Appel", tech: "Vapi.ai / SIP" },
      { num: "02", name_en: "Real-Time Table Capacity Check", name_fr: "Vérification Disponibilité Tables", tech: "POS Database" },
      { num: "03", name_en: "Voice Conversational Booking", name_fr: "Prise de Réservation Vocale", tech: "Vapi LLM Agent" },
      { num: "04", name_en: "WhatsApp Instant Ticket Dispatch", name_fr: "Envoi Ticket Confirmation WhatsApp", tech: "WhatsApp Cloud API" },
      { num: "05", name_en: "Staff Shift Notification & Summary", name_fr: "Résumé de Service pour l'Équipe", tech: "Slack Bot" }
    ]
  },

  zedprop: {
    code: "SYS-05",
    tag: "PROPTECH & REAL ESTATE",
    nodesCount: "60+ Nodes",
    images: {
      full: "assets/workflows/zedprop/canvas-full.png",
      gallery: [
        { label: "ZedProp Full Engine", src: "assets/workflows/zedprop/canvas-full.png" },
        { label: "Tenant Applicant Intake", src: "assets/workflows/zedprop/canvas-part1.png" },
        { label: "Solvency Scoring", src: "assets/workflows/zedprop/canvas-part2.png" },
        { label: "PDF Lease & DocuSign", src: "assets/workflows/zedprop/canvas-part3.png" }
      ]
    },
    title_en: "Automated Lease Generation & WhatsApp Property Management",
    title_fr: "Génération Automatique de Baux & Gestion Locative WhatsApp",
    desc_en: "A PropTech engine that speeds up tenant onboarding from days to minutes. Captures applicant data, runs automated solvency screening, dynamically compiles legal PDF leases, and coordinates maintenance ticketing over WhatsApp.",
    desc_fr: "Un moteur PropTech qui réduit l'onboarding locataire de plusieurs jours à quelques minutes. Capture les dossiers, vérifie la solvabilité, génère les baux juridiques en PDF et gère les tickets d'incident sur WhatsApp.",
    specs: [
      { label_en: "Lease Generation Latency", label_fr: "Génération du Bail Juridique", val: "< 6 seconds" },
      { label_en: "Tenant Screening Workflow", label_fr: "Screening Candidat", val: "Automated Rule Engine" },
      { label_en: "PDF Engine", label_fr: "Moteur PDF", val: "html2pdf Node" },
      { label_en: "Communication Channel", label_fr: "Canal Locataire", val: "WhatsApp Cloud API" }
    ],
    stack: ["n8n PropTech", "WhatsApp Cloud API", "html2pdf Engine", "Airtable", "DocuSign", "Cloud Storage"],
    nodes: [
      { num: "01", name_en: "Applicant Profile Ingestion", name_fr: "Ingestion Dossier Candidat", tech: "WhatsApp / Webhook" },
      { num: "02", name_en: "Automated Solvency Validation", name_fr: "Validation Solvabilité & Pièces", tech: "Validation Engine" },
      { num: "03", name_en: "Dynamic Legal PDF Lease Build", name_fr: "Génération Dynamique Bail PDF", tech: "html2pdf Compiler" },
      { num: "04", name_en: "Digital Signature & Deposit Flow", name_fr: "Signature Électronique & Dépôt", tech: "DocuSign / Stripe" },
      { num: "05", name_en: "WhatsApp Tenant Hub & Ticketing", name_fr: "Espace Locataire & Incidents", tech: "WhatsApp Chatbot" }
    ]
  }
};

// ==========================================
// 3. APP STATE & INITIALIZATION
// ==========================================
let currentLang = localStorage.getItem("slx_lang") || "en";
let activeEngineKey = "leadgen";
let currentViewMode = "canvas"; // "canvas" or "pipeline"

document.addEventListener("DOMContentLoaded", () => {
  initLanguage();
  renderEngineViewer(activeEngineKey);
  initCalculator();
  initFaqAccordion();
  initModals();
  initLightbox();
  initMobileMenu();
});

// ==========================================
// 4. LANGUAGE SWITCHER LOGIC
// ==========================================
function initLanguage() {
  const langButtons = document.querySelectorAll(".lang-btn");
  langButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const selectedLang = btn.getAttribute("data-lang");
      setLanguage(selectedLang);
    });
  });

  // Apply initial language
  setLanguage(currentLang);
}

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("slx_lang", lang);

  // Update HTML lang attribute
  document.documentElement.lang = lang;

  // Update button active states
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
  });

  // Translate all data-i18n elements
  const dict = translations[lang] || translations.en;
  document.querySelectorAll("[data-i18n]").forEach(elem => {
    const key = elem.getAttribute("data-i18n");
    if (dict[key]) {
      elem.innerHTML = dict[key];
    }
  });

  // Re-render engine viewer with new language
  renderEngineViewer(activeEngineKey);

  // Re-calculate ROI with localized text
  calculateROI();
}

// ==========================================
// 5. SYSTEMS SHOWCASE RENDERER
// ==========================================
function renderEngineViewer(engineKey) {
  activeEngineKey = engineKey;
  const engine = enginesData[engineKey];
  if (!engine) return;

  const viewer = document.getElementById("engineViewer");
  if (!viewer) return;

  const isFr = currentLang === "fr";
  const dict = translations[currentLang] || translations.en;
  const title = isFr ? engine.title_fr : engine.title_en;
  const desc = isFr ? engine.desc_fr : engine.desc_en;

  // Generate nodes HTML
  const nodesHtml = engine.nodes.map((node, index) => {
    const nodeName = isFr ? node.name_fr : node.name_en;
    const activeClass = index === 0 ? "active-node" : "";
    return `
      <div class="pipeline-node ${activeClass}" data-node-idx="${index}">
        <div class="node-left">
          <span class="node-num">${node.num}</span>
          <span class="node-name">${nodeName}</span>
        </div>
        <span class="node-tech">${node.tech}</span>
      </div>
    `;
  }).join("");

  // Generate specs HTML
  const specsHtml = engine.specs.map(spec => {
    const specLabel = isFr ? spec.label_fr : spec.label_en;
    return `
      <div class="spec-item">
        <span class="spec-lbl">${specLabel}</span>
        <span class="spec-val">${spec.val}</span>
      </div>
    `;
  }).join("");

  // Generate stack pills HTML
  const stackHtml = engine.stack.map(item => `
    <span class="stack-tag">${item}</span>
  `).join("");

  // Generate thumbnails gallery HTML
  const thumbsHtml = engine.images.gallery.map((img, idx) => `
    <button class="thumb-btn ${idx === 0 ? 'active' : ''}" data-src="${img.src}" data-label="${img.label}">
      <span>${img.label}</span>
    </button>
  `).join("");

  viewer.innerHTML = `
    <div class="viewer-grid">
      <!-- Left: Real Production Architecture Canvas & Node Breakdown -->
      <div class="viewer-canvas">
        <div class="canvas-header">
          <div class="canvas-title">
            <span>CANVAS: ${engine.code}</span>
          </div>
          <div class="canvas-mode-toggle">
            <button class="mode-btn ${currentViewMode === 'canvas' ? 'active' : ''}" id="toggleCanvasMode">
              ${dict.view_toggle_canvas}
            </button>
            <button class="mode-btn ${currentViewMode === 'pipeline' ? 'active' : ''}" id="togglePipelineMode">
              ${dict.view_toggle_pipeline}
            </button>
          </div>
          <div class="canvas-nodes-count">${engine.nodesCount}</div>
        </div>

        <!-- Mode 1: Real HD n8n Canvas Image Preview -->
        <div class="canvas-image-view ${currentViewMode === 'canvas' ? '' : 'hidden'}" id="canvasImageView">
          <div class="image-wrapper" title="${dict.click_to_zoom}" id="activeImageWrapper">
            <img src="${engine.images.full}" alt="${title}" class="n8n-canvas-img" id="mainCanvasImg">
            <div class="image-overlay">
              <span class="zoom-badge">${dict.click_to_zoom}</span>
            </div>
          </div>
          <div class="image-gallery-tabs">
            ${thumbsHtml}
          </div>
        </div>

        <!-- Mode 2: Interactive Pipeline Nodes Flow -->
        <div class="pipeline-flow ${currentViewMode === 'pipeline' ? '' : 'hidden'}" id="pipelineFlowView">
          ${nodesHtml}
        </div>
      </div>

      <!-- Right: Technical Specification Panel -->
      <div class="viewer-details">
        <div class="engine-hero-badge">${engine.tag}</div>
        <h3 class="engine-detail-title">${title}</h3>
        <p class="engine-detail-desc">${desc}</p>
        
        <div class="spec-matrix">
          ${specsHtml}
        </div>

        <div class="stack-tags">
          ${stackHtml}
        </div>
      </div>
    </div>
  `;

  // Update tabs active state
  document.querySelectorAll(".engine-tab").forEach(tab => {
    tab.classList.toggle("active", tab.getAttribute("data-engine") === engineKey);
  });

  // Attach View Mode Toggle Handlers
  const toggleCanvasBtn = document.getElementById("toggleCanvasMode");
  const togglePipelineBtn = document.getElementById("togglePipelineMode");
  const canvasImageView = document.getElementById("canvasImageView");
  const pipelineFlowView = document.getElementById("pipelineFlowView");

  if (toggleCanvasBtn && togglePipelineBtn) {
    toggleCanvasBtn.addEventListener("click", () => {
      currentViewMode = "canvas";
      toggleCanvasBtn.classList.add("active");
      togglePipelineBtn.classList.remove("active");
      canvasImageView.classList.remove("hidden");
      pipelineFlowView.classList.add("hidden");
    });

    togglePipelineBtn.addEventListener("click", () => {
      currentViewMode = "pipeline";
      togglePipelineBtn.classList.add("active");
      toggleCanvasBtn.classList.remove("active");
      pipelineFlowView.classList.remove("hidden");
      canvasImageView.classList.add("hidden");
    });
  }

  // Attach Gallery Thumbnail Click Handlers
  const mainImg = document.getElementById("mainCanvasImg");
  const thumbBtns = viewer.querySelectorAll(".thumb-btn");
  thumbBtns.forEach(tBtn => {
    tBtn.addEventListener("click", () => {
      thumbBtns.forEach(b => b.classList.remove("active"));
      tBtn.classList.add("active");
      const newSrc = tBtn.getAttribute("data-src");
      if (mainImg) mainImg.src = newSrc;
    });
  });

  // Attach Image Lightbox Click
  const imgWrapper = document.getElementById("activeImageWrapper");
  if (imgWrapper && mainImg) {
    imgWrapper.addEventListener("click", () => {
      openLightbox(mainImg.src, title);
    });
  }

  // Attach node click handlers for subtle micro-interaction in pipeline mode
  viewer.querySelectorAll(".pipeline-node").forEach(nodeElem => {
    nodeElem.addEventListener("click", () => {
      viewer.querySelectorAll(".pipeline-node").forEach(n => n.classList.remove("active-node"));
      nodeElem.classList.add("active-node");
    });
  });
}

// Engine tab listeners
const engineTabs = document.querySelectorAll(".engine-tab");
engineTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    const engineKey = tab.getAttribute("data-engine");
    renderEngineViewer(engineKey);
  });
});

// Footer direct engine links
document.querySelectorAll("[data-engine-click]").forEach(link => {
  link.addEventListener("click", (e) => {
    const engineKey = link.getAttribute("data-engine-click");
    renderEngineViewer(engineKey);
  });
});

// ==========================================
// 6. DYNAMIC ROI CALCULATOR ENGINE
// ==========================================
const industryHourlyRates = {
  agency: 45,       // Average hourly operational cost ($)
  saas: 55,
  healthcare: 42,
  hospitality: 28,
  realestate: 38
};

function initCalculator() {
  const industrySelect = document.getElementById("calcIndustry");
  const teamSlider = document.getElementById("calcTeamSize");
  const hoursSlider = document.getElementById("calcHours");

  if (!teamSlider || !hoursSlider) return;

  const updateTeamLabel = () => {
    const val = teamSlider.value;
    const isFr = currentLang === "fr";
    document.getElementById("valTeamSize").textContent = `${val} ${isFr ? "Personnes" : "People"}`;
  };

  const updateHoursLabel = () => {
    const val = hoursSlider.value;
    const isFr = currentLang === "fr";
    document.getElementById("valHours").textContent = `${val} ${isFr ? "Heures" : "Hours"}`;
  };

  industrySelect.addEventListener("change", calculateROI);
  
  teamSlider.addEventListener("input", () => {
    updateTeamLabel();
    calculateROI();
  });

  hoursSlider.addEventListener("input", () => {
    updateHoursLabel();
    calculateROI();
  });

  updateTeamLabel();
  updateHoursLabel();
  calculateROI();
}

function calculateROI() {
  const industrySelect = document.getElementById("calcIndustry");
  const teamSlider = document.getElementById("calcTeamSize");
  const hoursSlider = document.getElementById("calcHours");

  if (!industrySelect || !teamSlider || !hoursSlider) return;

  const industry = industrySelect.value || "agency";
  const teamSize = parseInt(teamSlider.value, 10) || 5;
  const hoursPerWeek = parseInt(hoursSlider.value, 10) || 6;

  // Conservative: 35% automation coverage, avg €19/hr equivalent labor cost
  const AUTOMATION_COVERAGE = 0.35;
  const AVG_HOURLY_EQUIV = 19; // €/hr — mid-market European/international avg

  const totalAnnualHours = teamSize * hoursPerWeek * 52;
  const freedHours = Math.round(totalAnnualHours * AUTOMATION_COVERAGE);
  const laborEquiv = Math.round(freedHours * AVG_HOURLY_EQUIV);

  // Payback: based on Flow Sprint entry price (€149)
  const entryPrice = 149;
  const dailySavings = laborEquiv / 365;
  const paybackDays = dailySavings > 0
    ? Math.max(7, Math.min(60, Math.round(entryPrice / dailySavings)))
    : 30;

  const isFr = currentLang === "fr";

  // Primary display: hours freed
  const formattedHours = isFr
    ? freedHours.toLocaleString("fr-FR") + " h/an"
    : freedHours.toLocaleString("en-US") + " hrs/yr";

  // Secondary: labor equiv
  const formattedLabor = isFr
    ? "~" + laborEquiv.toLocaleString("fr-FR") + " €"
    : "~€" + laborEquiv.toLocaleString("en-US");

  // Update DOM
  const resSavedHours = document.getElementById("resSavedHours");
  const resSavedCapital = document.getElementById("resSavedCapital");
  const resPayback = document.getElementById("resPayback");

  if (resSavedHours) resSavedHours.textContent = formattedHours;
  if (resSavedCapital) resSavedCapital.textContent = formattedLabor;
  if (resPayback) resPayback.textContent = `< ${paybackDays} ${isFr ? "Jours" : "Days"}`;
}

// ==========================================
// 7. LIGHTBOX MODAL FOR REAL N8N SCREENSHOTS
// ==========================================
function initLightbox() {
  // Create Lightbox DOM element if it doesn't exist
  let lightbox = document.getElementById("canvasLightbox");
  if (!lightbox) {
    lightbox = document.createElement("div");
    lightbox.id = "canvasLightbox";
    lightbox.className = "lightbox-backdrop";
    lightbox.innerHTML = `
      <div class="lightbox-container">
        <button class="lightbox-close" id="closeLightbox">&times;</button>
        <div class="lightbox-title" id="lightboxTitle">Architecture Canvas</div>
        <div class="lightbox-img-wrapper">
          <img src="" alt="" id="lightboxImg" class="lightbox-img">
        </div>
      </div>
    `;
    document.body.appendChild(lightbox);

    const closeBtn = document.getElementById("closeLightbox");
    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
}

function openLightbox(src, title) {
  const lightbox = document.getElementById("canvasLightbox");
  const img = document.getElementById("lightboxImg");
  const titleEl = document.getElementById("lightboxTitle");
  if (!lightbox || !img) return;

  img.src = src;
  if (titleEl) titleEl.textContent = title;
  lightbox.classList.add("open");
}

function closeLightbox() {
  const lightbox = document.getElementById("canvasLightbox");
  if (lightbox) lightbox.classList.remove("open");
}

// ==========================================
// 8. FAQ ACCORDION HANDLERS
// ==========================================
function initFaqAccordion() {
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(item => {
    const questionBtn = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    questionBtn.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      
      // Close others
      faqItems.forEach(other => {
        other.classList.remove("open");
        const otherAnswer = other.querySelector(".faq-answer");
        if (otherAnswer) otherAnswer.style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add("open");
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });
}

// ==========================================
// 9. AUDIT MODAL & FORM HANDLERS
// ==========================================
function initModals() {
  const modal = document.getElementById("auditModal");
  const closeBtn = document.getElementById("closeAuditModal");
  const openButtons = document.querySelectorAll(".open-audit-modal");
  const auditForm = document.getElementById("auditForm");
  const successBox = document.getElementById("modalSuccess");

  const openModal = () => {
    if (modal) modal.classList.add("open");
  };

  const closeModal = () => {
    if (modal) modal.classList.remove("open");
  };

  openButtons.forEach(btn => btn.addEventListener("click", openModal));
  if (closeBtn) closeBtn.addEventListener("click", closeModal);

  // Close on backdrop click
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  // Handle Form Submission to FormSpree
  if (auditForm) {
    auditForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      
      const submitBtn = auditForm.querySelector("button[type='submit']");
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerText = currentLang === "fr" ? "Envoi en cours..." : "Sending...";
      }

      const formData = new FormData(auditForm);
      formData.append("leadName", document.getElementById("leadName")?.value || "");
      formData.append("email", document.getElementById("leadEmail")?.value || "");
      formData.append("company", document.getElementById("leadCompany")?.value || "");
      formData.append("target", document.getElementById("leadTarget")?.value || "");
      formData.append("details", document.getElementById("leadDetails")?.value || "");

      try {
        const response = await fetch("https://formspree.io/f/xojnagjg", {
          method: "POST",
          body: formData,
          headers: {
            "Accept": "application/json"
          }
        });

        if (response.ok) {
          auditForm.style.display = "none";
          if (successBox) successBox.classList.remove("hidden");
        } else {
          alert(currentLang === "fr" ? "Erreur d'envoi. Veuillez réessayer." : "Error sending request. Please try again.");
        }
      } catch (err) {
        alert(currentLang === "fr" ? "Erreur réseau. Veuillez vérifier votre connexion." : "Network error. Please check your connection.");
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerText = currentLang === "fr" ? "Confirmer" : "Confirm";
        }
      }
    });
  }
}

// ==========================================
// 10. MOBILE MENU TOGGLE
// ==========================================
function initMobileMenu() {
  const toggle = document.getElementById("mobileToggle");
  const navMenu = document.getElementById("navMenu");

  if (!toggle || !navMenu) return;

  toggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });

  navMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
    });
  });
}
