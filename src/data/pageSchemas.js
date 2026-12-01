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
        key: 'tedx_talks',
        label: '4. TEDx Talks & Global Addresses',
        hasImage: false,
        hasCta: false,
        hasItems: true,
        itemsLabel: 'TEDx Events (Event & City)',
        defaultItems: FOUNDER_PROFILE.tedxTalks.map((t) => ({ title: t.event, desc: t.city }))
      },
      { key: 'founder_signature', label: '5. Founder Signature & Philosophy', hasImage: true, hasCta: false },
    ]
  },
  {
    slug: 'why-hqx',
    label: 'Why HQX',
    route: '/why-hqx',
    description: 'Walking portal video hero, Industries & Academic Institutions Impacted, and Global Footprint.',
    sections: [
      { key: 'impacted_industries', label: '1. Industries & Academic Institutions', hasImage: true, hasCta: true },
      { key: 'footprint_banner', label: '2. Nationwide & Global Footprint', hasImage: false, hasCta: true },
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
