import { WELLBEING_INVESTMENT_PILLARS, KEY_THEMES } from '../context/DataContext';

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
      { key: 'founder_signature', label: '2. Founder Signature & Philosophy', hasImage: true, hasCta: false },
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
      { key: 'ethos_roi', label: '2. Workplace ROI & Engagement Narrative', hasImage: false, hasCta: true },
    ]
  },
  {
    slug: 'leadership-deep-dive',
    label: 'Leadership Deep Dive',
    route: '/leadership-deep-dive',
    description: 'Leadership iceberg hero, C-suite immersion modules, and executive FAQs.',
    sections: [
      { key: 'iceberg_immersion', label: '1. Leadership Iceberg Immersion', hasImage: true, hasCta: true },
      { key: 'deep_dive_outcomes', label: '2. Executive Offsite Outcomes', hasImage: false, hasCta: true },
    ]
  },
  {
    slug: 'engaging-workshops',
    label: 'Engaging Workshops',
    route: '/engaging-workshops',
    description: 'Interactive lightbulb hero, workshop catalog, and live roundtable immersion card.',
    sections: [
      { key: 'roundtable_immersion', label: '1. Live Roundtable Immersion Card', hasImage: true, hasCta: true },
      { key: 'workshops_intro', label: '2. Hands-On Workshop Labs Intro', hasImage: false, hasCta: true },
    ]
  },
  {
    slug: 'keynotes',
    label: 'Keynotes & Friday Talks',
    route: '/keynotes',
    description: '3D conference stage hero, Friday Talks spotlight, and keynote topic tracks.',
    sections: [
      { key: 'friday_talks', label: '1. Friday Talks Spotlight & Stage Photo', hasImage: true, hasCta: true },
      { key: 'keynote_tracks', label: '2. Flagship Keynote Tracks', hasImage: false, hasCta: true },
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
