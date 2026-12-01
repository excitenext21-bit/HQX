import { WELLBEING_INVESTMENT_PILLARS, KEY_THEMES, ENGAGEMENT_BENEFITS, FOUNDER_PROFILE } from '../context/DataContext';

/**
 * Per-Page Section Registry for HQX Page Studio (Otis-style section-by-section editor).
 * Every individual page lists its Hero + all content sections so admins can expand,
 * toggle visibility, edit text/images/CTAs/items, and save directly to Hostinger MySQL.
 */

export const HQX_PAGE_STUDIOS = [
  {
    slug: 'home',
    label: 'Home Page',
    route: '/',
    description: 'Hero cutout, Apex Commands marquee, 4 Reasons, Balance Horizon, Our Team, Benefits, 12 Key Themes, and NSG Warrior Showcase.',
    sections: [
      { key: 'credentials_card', label: '1. Hero Right Credentials', hasImage: false, hasCta: true },
      { key: 'nsg_showcase', label: '2. NSG Warrior Showcase', hasImage: true, hasCta: false },
      {
        key: 'reasons_header',
        label: '3. 4 Reasons Employee Productivity',
        hasImage: false,
        hasCta: true,
        hasItems: true,
        itemsLabel: 'Productivity Reason Rows (01–04)',
        defaultItems: WELLBEING_INVESTMENT_PILLARS
      },
      { key: 'worklife_horizon', label: '4. Balance Within Worklife Horizon', hasImage: false, hasCta: true },
      {
        key: 'key_themes_header',
        label: '5. The 12 Key Themes',
        hasImage: false,
        hasCta: false,
        hasItems: true,
        itemsLabel: 'Key Theme Cards (12)',
        defaultItems: KEY_THEMES
      },
      {
        key: 'benefits_engagement',
        label: '6. Benefits of Engagement',
        hasImage: false,
        hasCta: true,
        hasItems: true,
        singleLineItem: true,
        itemsLabel: 'Engagement Benefits List (10)',
        defaultItems: ENGAGEMENT_BENEFITS.map((b) => ({ title: b, desc: '' }))
      },
    ]
  },
  {
    slug: 'about-us',
    label: 'About Us',
    route: '/about-us',
    description: 'Editorial hero, 4-pill media showcase, corporate engagements, and philosophy narrative.',
    sections: [
      { key: 'showcase_media', label: '1. Stage & Video Showcase', hasImage: true, hasCta: true },
      { key: 'mission_narrative', label: '2. Mission & Global Stewardship', hasImage: false, hasCta: true },
    ]
  },
  {
    slug: 'founder',
    label: 'Founder (Manny Anchan)',
    route: '/founder',
    description: 'Keynote hero portrait, About the Founder bio, executive pedigree, and TEDx highlights.',
    sections: [
      { key: 'founder_bio', label: '1. About the Founder Bio & Portrait', hasImage: true, hasCta: true },
      {
        key: 'executive_pedigree',
        label: '2. Executive Pedigree & Stewardship (01–04)',
        hasImage: false,
        hasCta: false,
        hasItems: true,
        itemsLabel: 'Pedigree Pillars (01–04)',
        defaultItems: [
          { title: 'Executive Education', desc: 'Harvard & Columbia Business School Alumni' },
          { title: 'Global Keynotes', desc: '4x TEDx Speaker (Katra, ElPro, Navrachana, Man Sagar)' },
          { title: 'Corporate Leadership', desc: 'GE Capital, HDFC Bank, Barclays, ABN AMRO, AUB, FAB' },
          { title: 'Global Footprint', desc: 'High-trust summits across 9 nations & 16 Indian states' }
        ]
      },
      {
        key: 'executive_epiphany',
        label: '3. 25-Year Executive Epiphany (Mission Card)',
        hasImage: false,
        hasCta: false
      },
      {
        key: 'mannys_journey',
        label: "4. Manny's Journey & Quote Section",
        hasImage: true,
        hasCta: true
      },
      { key: 'founder_signature', label: '5. Signature Quote Poster', hasImage: true, hasCta: false },
    ]
  },
  {
    slug: 'why-hqx',
    label: 'Why HQX',
    route: '/why-hqx',
    description: 'Walking portal video hero, statistics, 4 pillars of distinction, comparison table, and impacted industries.',
    sections: [
      {
        key: 'why_hqx_hero_stats',
        label: '1. Hero Docked Stats Strip (4 Items)',
        hasImage: false,
        hasCta: false,
        hasItems: true,
        hasValueField: true,
        itemsLabel: 'Hero Bottom Stats',
        defaultItems: [
          { value: '+31%', title: 'Productivity Lift' },
          { value: '-28%', title: 'Executive Burnout' },
          { value: '25+ Yrs', title: 'Fortune Executive DNA' },
          { value: '100 Days', title: 'Behavioral Rewiring' }
        ]
      },
      {
        key: 'statistics_overview',
        label: '2. Statistics & Metrics (6 Items)',
        hasImage: false,
        hasCta: false,
        hasItems: true,
        hasValueField: true,
        itemsLabel: 'Core Metrics (6 Items)',
        defaultItems: [
          { value: '30+', title: 'Years of experience' },
          { value: '18+', title: 'Countries worked in' },
          { value: '25,000+', title: 'Executives Trained' },
          { value: '1,000+', title: 'Speaking hours' },
          { value: '95%', title: 'Rating' },
          { value: '3', title: 'TEDx Talks' }
        ]
      },
      {
        key: 'supportive_features',
        label: '3. Supportive Guidance Cards (4 Items)',
        hasImage: false,
        hasCta: false,
        hasItems: true,
        itemsLabel: '2x2 Feature Cards',
        defaultItems: [
          { title: 'Personalized Care', desc: 'Customized wellness plans tailored to your personal goals.' },
          { title: 'Expert Therapist', desc: 'Certified therapists focused on your mental wellness journey.' },
          { title: 'Flexible Across', desc: 'Insurance-friendly with flexible online and in-person appointments.' },
          { title: 'Proven Support', desc: 'Trusted care backed by 24/7 crisis support whenever needed.' }
        ]
      },
      {
        key: 'four_pillars',
        label: '4. The Four Pillars of Distinction (01–04)',
        hasImage: false,
        hasCta: false,
        hasItems: true,
        hasPillarFields: true,
        itemsLabel: 'Four Pillars',
        defaultItems: [
          {
            tag: 'Aristotelian Ethics',
            title: 'Eudaimonia Over Superficial Hedonism',
            desc: "Generic corporate wellness programs offer transactional perks—pizza lunches, gym discounts, or meditation apps with single-digit retention. HQX cultivates Aristotle's classical Eudaimonia (human flourishing through purpose, virtue, and self-realization), eradicating employee cynicism at its structural root.",
            metric: 'Sustained Inner Vitality'
          },
          {
            tag: 'Global Leadership',
            title: 'Real C-Suite DNA & Boardroom Fluency',
            desc: 'HQX was founded not by theoretical life coaches, but by an executive with 25 years of global management. Our sessions speak the rigorous language of EBITDA, talent retention, executive succession, and quarterly accountability.',
            metric: 'Fortune Executive Credibility'
          },
          {
            tag: 'Evidence-Based ROI',
            title: 'Measurable Enterprise ROI',
            desc: 'We believe happiness without measurement is mere wishful thinking. Our 100-day structured habit architecture delivers clear, quantified organizational ROI across productivity uplift, reduced stress absenteeism, and elevated team retention.',
            metric: '+31% Productivity Surge'
          },
          {
            tag: 'Systemic Framework',
            title: 'Proprietary 5-Pillar Holistic Architecture',
            desc: 'Human beings are complex ecosystems. A weakness in financial anxiety or emotional poise drags down physical vitality and leadership capacity. Our 5-Pillar framework treats the whole executive, creating compounding positive feedback loops.',
            metric: '360° Compounding Impact'
          }
        ]
      },
      {
        key: 'hqx_comparison',
        label: '5. How HQX™ Compares (Table)',
        hasImage: false,
        hasCta: false,
        hasItems: true,
        hasComparisonCols: true,
        itemsLabel: 'Comparison Criteria Rows',
        defaultItems: [
          { title: 'Stress resilience & foundational vitality', hqx: true, traditional: true, apps: true },
          { title: 'Aristotelian Eudaimonia & deep purpose alignment', hqx: true, traditional: false, apps: false },
          { title: '100-day neuroplastic habit rewiring architecture', hqx: true, traditional: false, apps: false },
          { title: 'Direct C-Suite engagement & boardroom alignment', hqx: true, traditional: false, apps: false },
          { title: 'Proprietary 360° 5-pillar ecosystem (Mental to Financial)', hqx: true, traditional: true, apps: false },
          { title: 'World-class faculty (Olympians, C-Suite, Ivy League)', hqx: true, traditional: false, apps: false },
          { title: 'Quantified EBITDA & hard enterprise ROI attribution', hqx: true, traditional: false, apps: false },
          { title: 'Sustainable antifragile culture (Zero employee cynicism)', hqx: true, traditional: false, apps: false }
        ]
      },
      {
        key: 'impacted_industries',
        label: '6. Industries & Academic Institutions Impacted (01–04)',
        hasImage: false,
        hasCta: false,
        hasItems: true,
        hasItemImage: true,
        hasIndustryFields: true,
        itemsLabel: 'Industry Cards (01–04)',
        defaultItems: [
          {
            title: 'Banking, Capital Markets & Legal',
            image: '/images/hero_showcase/manny_absa_bank.jpg',
            whatWeDid: 'HQX architected comprehensive C-suite alignment conclaves, high-stakes cognitive resilience retreats, and psychological safety frameworks for senior investment bankers, wealth managers, and legal partners. We immersed cross-border dealmakers in physiological stress-inoculation protocols, emotion-regulation rituals, and high-velocity focus sessions tailored to the intense demands of M&A execution and market volatility.',
            howItWasImpactful: 'Our eudaimonic intervention dismantled chronic burnout patterns across trading desks and advisory practices, elevating cognitive poise under severe regulatory scrutiny. Partner institutions reported a 42% decrease in senior talent attrition, superior collaborative clarity across regional hubs, and unified executive stewardship that directly safeguarded multi-billion-dollar portfolio mandates.',
            metric: '15+ Global Investment Banks & Legal Bastions'
          },
          {
            title: 'DeepTech, AI & Life Sciences',
            image: '/images/deeptech_impact_stage.jpg',
            whatWeDid: 'HQX embedded our proprietary 5-Pillar Eudaimonic Architecture inside high-velocity engineering pods, AI research laboratories, and clinical biotechnology teams. We implemented cognitive decompression sessions, asynchronous focus cycles, and empathetic team communication protocols designed to neutralize the relentless stress of rapid sprint iterations and complex drug discovery timelines.',
            howItWasImpactful: 'By replacing chronic panic-driven hustle with grounded inner vitality, technical organizations recorded an audited +31% productivity surge and a marked eradication of developer exhaustion. High-consequence engineering teams maintained accelerated code deployments and clinical trial breakthroughs while experiencing near-zero turnover among mission-critical principal architects.',
            metric: 'High-Velocity Exponential Engineering & Life Science Pods'
          },
          {
            title: 'Manufacturing, Infrastructure & Energy',
            image: '/images/hero_showcase/manny_founder_podium.jpg',
            whatWeDid: 'Operating across massive industrial assembly plants, energy transmission grids, and heavy automotive facilities spanning over 250,000 frontline professionals, HQX deployed systemic operational stamina protocols. We coached plant directors, shift supervisors, and field technicians in physical-emotional vitality, shift-transition ergonomics, and collaborative safety mindsets.',
            howItWasImpactful: 'The holistic initiative built an enduring bridge between shop-floor reality and executive boardrooms. Facilities logged substantial reductions in fatigue-related safety incidents, smoother cross-shift handoffs, and an elevated esprit de corps that bolstered plant uptime, supply-chain resilience, and frontline organizational pride.',
            metric: '250,000+ Plant & Field Professionals Catalyzed'
          },
          {
            title: 'Elite Academia & Global Institutions',
            image: '/images/hero_showcase/manny_tedx_katra_stage.jpg',
            whatWeDid: 'Through flagship keynote addresses, Ivy League forums, and MBA masterclasses at premier business schools and global school networks, HQX confronted the epidemic of transactional achievement anxiety. We engaged aspiring corporate leaders in eudaimonic ethics, purposeful self-discovery, and sustainable leadership philosophies.',
            howItWasImpactful: 'Graduating cohorts and faculty members gained enduring psychological foundations to navigate cutthroat corporate arenas without sacrificing personal well-being or integrity. Participating institutions noted significant improvements in student resilience indicators and launched dedicated mindfulness and purpose initiatives inspired by our engagements.',
            metric: '18+ Premier Academic Bastions & Global Forums'
          }
        ]
      },
      { key: 'footprint_banner', label: '7. Nationwide & Global Footprint', hasImage: false, hasCta: true },
    ]
  },
  {
    slug: 'eudaimonic-transformation',
    label: 'Eudaimonic Transformation',
    route: '/eudaimonic-transformation',
    description: 'Sunrise silhouette hero, hyperlapse clouds, transformation matrix, and 5-pillar framework.',
    sections: [
      { key: 'sunrise_philosophy', label: '1. Eudaimonic Philosophy & Sunrise Backdrop', hasImage: true, hasCta: true },
      { key: 'transformation_matrix', label: '2. Transformation Domain Matrix', hasImage: false, hasCta: false },
    ]
  },
  {
    slug: 'well-being-ethos',
    label: 'Well-Being Ethos',
    route: '/well-being-ethos',
    description: 'Halo Man hero, 5-pillar interactive ethos model, and corporate ROI benchmarks.',
    sections: [
      { key: 'halo_ethos', label: '1. 5-Pillar Well-Being Ethos Visual', hasImage: true, hasCta: true },
      {
        key: 'ethos_pillars',
        label: '2. The 5 Well-Being Pillars',
        hasImage: false,
        hasCta: false,
        hasItems: true,
        itemsLabel: 'Well-Being Pillars (5)',
        defaultItems: [
          { title: 'Mental Well-Being', desc: 'Cognitive Poise, Clarity & Attentional Architecture' },
          { title: 'Emotional Well-Being', desc: 'Affective Self-Regulation & Grounded Poise' },
          { title: 'Social Well-Being', desc: 'Belonging, Camaraderie & Trust Networks' },
          { title: 'Physical Well-Being', desc: 'Biological Vitality, Sleep & Sustained Stamina' },
          { title: 'Financial Well-Being', desc: 'Abundance Psychology & Strategic Stewardship' }
        ]
      },
      { key: 'ethos_roi', label: '3. Workplace ROI & Engagement Narrative', hasImage: false, hasCta: true },
    ]
  },
  {
    slug: 'leadership-deep-dive',
    label: 'Leadership Deep Dive',
    route: '/leadership-deep-dive',
    description: 'Leadership iceberg hero, C-suite immersion modules, and executive FAQs.',
    sections: [
      { key: 'iceberg_immersion', label: '1. Leadership Iceberg Immersion', hasImage: true, hasCta: true },
      {
        key: 'deep_dive_faqs',
        label: '2. Executive Immersion FAQs',
        hasImage: false,
        hasCta: false,
        hasItems: true,
        itemsLabel: 'FAQ Questions & Answers',
        defaultItems: [
          { title: 'What is the ideal format and duration for a Leadership Deep Dive?', desc: 'The immersion runs across 2 to 3 full days in a residential or executive offsite setting, intentionally structured to remove senior decision-makers from operational noise into deep strategic reflection and experiential mastery.' },
          { title: 'Who is this program designed for and what is the cohort size?', desc: 'Leadership Deep Dive is tailored for cohorts of 15 to 60 senior CXOs, board members, and business unit leaders—maintaining an intimate environment for psychological safety and executive candor.' },
          { title: 'Who facilitates the Leadership Deep Dive sessions?', desc: 'Every immersion is personally conducted by HQX founder Manny Anchan alongside select multidisciplinary advisory faculty mentors.' },
          { title: 'Can modules be customized around our organization’s current challenges?', desc: 'Yes. Each cohort begins with pre-immersion leadership alignment discovery tailored to your enterprise priorities.' },
          { title: 'Where can Leadership Deep Dive offsites be hosted?', desc: 'We deliver immersions across domestic retreat hubs (Goa, Lonavala, Mumbai, Pune) and international destinations such as Tanzania and Mauritius.' },
          { title: 'How do we schedule a Leadership Deep Dive for our executive team?', desc: 'Reach out via our Contact page to share your target dates, cohort size, and strategic objectives.' }
        ]
      },
      { key: 'deep_dive_outcomes', label: '3. Executive Offsite Outcomes', hasImage: false, hasCta: true },
    ]
  },
  {
    slug: 'engaging-workshops',
    label: 'Engaging Workshops',
    route: '/engaging-workshops',
    description: 'Interactive lightbulb hero, workshop catalog, and live roundtable immersion card.',
    sections: [
      { key: 'roundtable_immersion', label: '1. Live Roundtable Immersion Card', hasImage: true, hasCta: true },
      {
        key: 'workshops_catalog',
        label: '2. Workshop Tracks & Modules',
        hasImage: false,
        hasCta: true,
        hasItems: true,
        itemsLabel: 'Workshop Programs',
        defaultItems: [
          { title: 'Strategic Thinking & Performance Optimization', desc: 'Enhance professional capabilities, eliminate execution bottlenecks, and align operational priorities with strategic long-term vision.' },
          { title: 'Mindfulness, Self-Compassion & Stress Resilience', desc: 'Autonomic nervous system regulation, vagal tone activation, mindfulness techniques, and clinical burnout prevention.' },
          { title: 'Grit, Composure & Championship Team Dynamics', desc: 'Lessons from international sports podiums on bouncing back from setbacks, maintaining composure, and clutch execution.' },
          { title: 'Conscious Parenting & Work-Life Harmony', desc: 'Navigating executive pressure while showing up emotionally grounded for modern families.' }
        ]
      },
    ]
  },
  {
    slug: 'keynotes',
    label: 'Keynotes & Friday Talks',
    route: '/keynotes',
    description: '3D conference stage hero, Friday Talks spotlight, and keynote topic tracks.',
    sections: [
      { key: 'friday_talks', label: '1. Friday Talks Spotlight & Stage Photo', hasImage: true, hasCta: true },
      {
        key: 'keynote_tracks',
        label: '2. Flagship Keynote Tracks',
        hasImage: false,
        hasCta: true,
        hasItems: true,
        itemsLabel: 'Keynote Topics (4)',
        defaultItems: [
          { title: 'The Happiness Maverick: The Science of High Performance', desc: 'Manny Anchan’s flagship corporate keynote unraveling how top Fortune 500 performers replace exhaustion with sustainable joy, purposeful clarity, and biological vitality.' },
          { title: 'Friday Talks: Fast-Paced Employee Engagement', desc: 'A vibrant, high-energy session delivering immediate neuroscience hacks on purpose alignment, team cohesion, and entering high-restoration weekends.' },
          { title: 'Psychology of Wealth: Beyond Financial Scarcity', desc: 'Decoding financial anxiety, cultivating abundance mindsets, and aligning material stewardship with enduring personal and enterprise legacy.' },
          { title: 'Grit, Grace & Governance: Leading When Things Break', desc: 'Lessons from 25 years at GE Capital, Barclays & ABN AMRO on managing volatility, investor scrutiny, and cross-cultural team panic with unshakeable calm.' }
        ]
      },
    ]
  },
  {
    slug: 'micro-courses',
    label: '100-Day Micro Courses',
    route: '/micro-courses',
    description: 'Golden hourglass hero, 100-day curriculum tabs, mini masteries, and course catalog.',
    sections: [
      { key: 'mini_masteries', label: '1. 100-Day Mini Masteries Banner', hasImage: true, hasCta: true },
      { key: 'curriculum_overview', label: '2. Daily 10-Minute Habit Curriculum', hasImage: false, hasCta: false },
    ]
  },
  {
    slug: 'happyu-app',
    label: 'HappyU App',
    route: '/happyu-app',
    description: 'Digital pocket well-being companion hero, enterprise features, and benefits carousel.',
    sections: [
      { key: 'app_overview', label: '1. Pocket Well-Being Companion Overview', hasImage: true, hasCta: true },
      { key: 'enterprise_telemetry', label: '2. Enterprise Pulse Analytics', hasImage: false, hasCta: true },
    ]
  },
  {
    slug: 'team',
    label: 'Our Team & Faculty',
    route: '/team',
    description: 'Team hero slider, category filterable faculty grid, and advisory session modal.',
    sections: [
      { key: 'faculty_intro', label: '1. Global Faculty Directory Header', hasImage: true, hasCta: true },
    ]
  },
  {
    slug: 'podcast',
    label: 'HQX Podcast & Press',
    route: '/podcast',
    description: 'Podcast hero, YouTube episode spotlight, and print media coverage.',
    sections: [
      { key: 'podcast_spotlight', label: '1. Podcast & Press Spotlight', hasImage: true, hasCta: true },
    ]
  },
  {
    slug: 'books',
    label: 'Books Library',
    route: '/books',
    description: 'Published books catalog and Author Collector Edition spotlight.',
    sections: [
      { key: 'author_spotlight', label: '1. Author Spotlight & Collector Edition', hasImage: true, hasCta: true },
    ]
  },
  {
    slug: 'contact',
    label: 'Contact Page',
    route: '/contact',
    description: '3D particle connection hero, Priority Desk strip, Mumbai HQ details, and booking form.',
    sections: [
      { key: 'booking_intro', label: '1. Executive Booking Intro', hasImage: false, hasCta: true },
    ]
  }
];
