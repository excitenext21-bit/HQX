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
      {
        key: 'global_scale',
        label: '7. Engineered for Global Scale. Transform Without Borders.',
        hasImage: false,
        hasCta: false,
        hasItems: true,
        hasValueField: true,
        itemsLabel: 'Global Scale Metrics (3 Items)',
        defaultItems: [
          { value: '16+', title: 'Indian States Covered' },
          { value: '9', title: 'Sovereign Global Hubs' },
          { value: '100k+', title: 'Leaders Energized' }
        ]
      },
    ]
  },
  {
    slug: 'eudaimonic-transformation',
    label: 'Eudaimonic Transformation',
    route: '/eudaimonic-transformation',
    description: 'Sunrise silhouette hero, 4 enterprise levers, 5-pillar Architecture of Flourishing, Manny quote banner, and 4-domain matrix.',
    sections: [
      {
        key: 'eudaimonic_hero_levers',
        label: '1. Hero Docked Enterprise Levers (4 Items)',
        hasImage: false,
        hasCta: false,
        hasItems: true,
        itemsLabel: 'Enterprise Levers (4)',
        defaultItems: [
          { title: 'Engagement', desc: 'Fostering deep psychological connection with daily enterprise missions.' },
          { title: 'Productivity', desc: 'Optimizing attentional architecture and eliminating cognitive friction.' },
          { title: 'Collaboration', desc: 'Eradicating departmental silos through radical trust and camaraderie.' },
          { title: 'Profitability', desc: 'Translating employee vitality and resilience directly into bottom-line gains.' }
        ]
      },
      {
        key: 'architecture_pillars',
        label: '2. The Architecture of Flourishing (5 Pillars)',
        hasImage: false,
        hasCta: false,
        hasItems: true,
        hasPillarFields: true,
        hasBreakdownField: true,
        itemsLabel: 'Flourishing Pillars (5)',
        defaultItems: [
          {
            tag: 'From Coercion to Inspiration',
            title: 'Leadership',
            teaser: 'Anchoring executive presence in moral clarity and unshakeable emotional equilibrium.',
            desc: 'True leadership is anchored in moral clarity, personal sovereignty, and emotional equilibrium.',
            metric: '38% Lift in Team Ownership Metrics',
            breakdownText: 'Radical Authenticity: Eradicating executive imposter syndrome and cultivating unshakeable grounded presence.\nPsychological Safety Architectures: Structuring corporate rituals where candor is celebrated and risks are rewarded.\nVisionary Delegation: Empowering middle management with high contextual autonomy and zero micromanagement.',
            image: '/images/hero_showcase/founder_hero_keynote_hires.jpg'
          },
          {
            tag: 'Thriving Amid Disruption',
            title: 'Adaptability',
            teaser: 'Rewiring corporate patterns to rapidly unlearn obsolete models without cognitive friction.',
            desc: 'The capacity to rapidly unlearn obsolete organizational patterns without triggering amygdala panic.',
            metric: '45% Faster Strategic Pivots',
            breakdownText: 'Neuroplastic Decision Frames: Rewiring mental models to view disruption as an iterative laboratory.\nCross-Functional Speed: Eliminating bureaucratic bottlenecks through rapid stand-ups and decoupled sprint teams.\nAnti-Fragility Training: Designing systems that actually gain strength from volatile market fluctuations.',
            image: '/images/hero_showcase/manny_big_bold_brave.jpg'
          },
          {
            tag: 'Grit Without Burnout',
            title: 'Resilience',
            teaser: 'Developing sustainable somatic regulation and cognitive reframing under peak pressure.',
            desc: 'Developing sustainable endurance that enables executives to withstand peak stress while maintaining calm clarity.',
            metric: '42% Reduction in Executive Burnout',
            breakdownText: 'Somatic Regulation: Utilizing controlled breathwork and HRV pacing to instantly mute acute cortisol spikes.\nCognitive Reframing: Turning setbacks from existential threats into tactical operational puzzles.\nStrategic Downtime: Implementing institutional rest and detachment protocols that supercharge creative throughput.',
            image: '/images/why-hqx-man-think.jpg'
          },
          {
            tag: 'Systematizing Daily Excellence',
            title: 'Discipline',
            teaser: 'Replacing erratic motivation with automatic high-leverage focus rituals.',
            desc: 'Replacing erratic motivational bursts with seamless, automatic micro-habits that generate compound advantages.',
            metric: '3.2x Improvement in Sprint Completion',
            breakdownText: 'Habit Stacking Protocols: Anchoring high-leverage focus rituals onto established workday milestones.\nFriction Elimination: Removing micro-distractions and cognitive drains from high-stakes decision makers.\nContinuous Accountability: Transparent metric trackers and peer feedback pods that ensure execution.',
            image: '/images/hero_showcase/manny_absa_bank.jpg'
          },
          {
            tag: 'Fluid Collaboration Across Generations',
            title: 'Flexibility',
            teaser: 'Dissolving dogmatic silos to harmonize multigenerational executive talent.',
            desc: 'Dissolving dogmatic rigidity while upholding rigorous high-performance quality benchmarks.',
            metric: '29% Increase in Inter-Departmental Synergy',
            breakdownText: 'Generational Bridge-Building: Harmonizing baby boomer executive stewardship with Gen-Z innovation and purpose.\nDynamic Role Fluidity: Encouraging talent to rotate seamlessly into cross-domain emergency crisis pods.\nEmpathic Negotiation: Reaching win-win commercial and relational agreements with internal and external stakeholders.',
            image: '/images/hero_showcase/chapters_wellness_clean.jpg'
          }
        ]
      },
      {
        key: 'eudaimonic_quote_banner',
        label: '3. Manny Anchan Editorial Quote Banner',
        hasImage: true,
        hasCta: false
      },
      {
        key: 'transformation_matrix',
        label: '4. Problem Identification & Strategic Interventions (4 Domains)',
        hasImage: false,
        hasCta: false,
        hasItems: true,
        hasItemImage: true,
        hasMatrixFields: true,
        itemsLabel: 'Operational Domains (4)',
        defaultItems: [
          {
            title: 'Physical & Mental Wellness',
            image: '/profile_assets/page_4_img_1_305.jpeg',
            problemSummary: 'Chronic cognitive friction and unstructured recovery patterns trigger sustained cortisol elevations, destabilizing middle management and depleting executive decision velocity.',
            tagsText: 'Executive Audit, Somatic Friction, EBITDA Drag',
            problemsText: 'Lack of Mobility and desk-bound physical stagnation\nLack of recreational spaces and recovery zones in modern offices\nChallenges in habit formation & maintaining health routines\nEmotional unawareness & mood swings under deadline pressure\nBehaviour management and behavioural imbalances\nInadequate sleep & circadian rhythm disruption\nAcute work stress, chronic cortisol spikes, and executive burnout',
            solutionTitle: 'Validated HQX Architecture',
            interventionsText: 'Eating Right: Neuro-nutrition guidelines for sustained cognitive energy\nStress Management: Somatic down-regulation and vagal nerve activation\nRegulating Emotions: Mindful emotional awareness and affective labeling\nAnger Management: Conflict defusing protocols in high-stakes boards\nFitness & Daily Movement: Desk-side mobility resets every 45 minutes',
            protocolNote: 'HQX Behavioral Protocol • Empirically Calibrated',
            ctaLabel: 'Solution',
            ctaLink: '/well-being-ethos'
          },
          {
            title: 'Career & Executive Direction',
            image: '/profile_assets/page_7_img_3_521.jpeg',
            problemSummary: 'Chronic cognitive friction and unstructured recovery patterns trigger sustained cortisol elevations, destabilizing middle management and depleting executive decision velocity.',
            tagsText: 'Executive Audit, Somatic Friction, EBITDA Drag',
            problemsText: 'Lack of clarity regarding executive trajectory and next milestones\nFear of failure, catastrophic thinking, and risk aversion in leadership\nInability to make sound, grounded decisions under intense market pressure\nWeak work ethic, procrastination, and dopamine-distraction cycles\nUnrealistic professional expectations vs actual capability benchmarks\nMisalignment with management vision and organizational mission',
            solutionTitle: 'Validated HQX Architecture',
            interventionsText: 'Decision Making Frameworks: Inverting problems and second-order thinking\nSelf Direction & Focus: Deep work rituals and cognitive firewall architecture\nGoal Formulation: 90-day actionable OKRs tied to quarterly KPIs\nProblem Solving: Cross-functional post-mortems and root-cause mapping\nWork Ethics & Accountability: High-trust peer review mechanisms',
            protocolNote: 'HQX Behavioral Protocol • Empirically Calibrated',
            ctaLabel: 'Solution',
            ctaLink: '/well-being-ethos'
          },
          {
            title: 'Relationships & Social Cohesion',
            image: '/profile_assets/page_6_img_1_419.jpeg',
            problemSummary: 'Chronic cognitive friction and unstructured recovery patterns trigger sustained cortisol elevations, destabilizing middle management and depleting executive decision velocity.',
            tagsText: 'Executive Audit, Somatic Friction, EBITDA Drag',
            problemsText: 'Lack of meaningful connections and superficial workplace networks\nPreference for extreme isolation (Post-Covid psychological retreat)\nLack of shared social responsibility within organizations\nPeer comparison, toxic workplace envy, and status games\nSocietal expectations, unconscious biases, and cultural friction',
            solutionTitle: 'Validated HQX Architecture',
            interventionsText: 'Reflective practices that re-center communal trust\nAdvanced communication & active listening frameworks\nValues-driven collaborative leadership\nBuilding emotional intelligence (EQ) across cross-functional units',
            protocolNote: 'HQX Behavioral Protocol • Empirically Calibrated',
            ctaLabel: 'Solution',
            ctaLink: '/well-being-ethos'
          },
          {
            title: 'Sense of Self & Purpose',
            image: '/profile_assets/page_8_img_3_618.jpeg',
            problemSummary: 'Chronic cognitive friction and unstructured recovery patterns trigger sustained cortisol elevations, destabilizing middle management and depleting executive decision velocity.',
            tagsText: 'Executive Audit, Somatic Friction, EBITDA Drag',
            problemsText: 'Fear of ignorance & imposter syndrome in fast-moving industries\nLack of self-awareness, identity crisis, and blurred life vision\nTrapped in societal validation loops over authentic fulfillment',
            solutionTitle: 'Validated HQX Architecture',
            interventionsText: 'Self SWOT Analysis: Objective auditing of strengths and blindspots\nPurpose Setting via IKIGAI: Merging passion, mission, vocation, and profession\nMindful Leadership Foundations for grounded executive presence\nCompound Habit Building & Journaling for continuous self-evolution\nAligning Individual Soul Goals vs. Superficial Societal Validation',
            protocolNote: 'HQX Behavioral Protocol • Empirically Calibrated',
            ctaLabel: 'Solution',
            ctaLink: '/well-being-ethos'
          }
        ]
      }
    ]
  },
  {
    slug: 'well-being-ethos',
    label: 'Well-Being Ethos',
    route: '/well-being-ethos',
    description: 'Halo Man hero, docked metrics, 5 well-being pillars, engagement outcomes strip, 12 key themes checkerboard, and strategic ROI.',
    sections: [
      {
        key: 'wellbeing_hero_stats',
        label: '1. Hero Docked Stats Strip (4 Items)',
        hasImage: false,
        hasCta: false,
        hasItems: true,
        hasValueField: true,
        itemsLabel: 'Hero Bottom Stats',
        defaultItems: [
          { value: '+34%', title: 'Strategic Clarity' },
          { value: '-42%', title: 'Burnout Reduction' },
          { value: '+28%', title: 'Cross-Functional Synergy' },
          { value: '365 Days', title: 'Continuous Stewardship' }
        ]
      },
      {
        key: 'ethos_pillars',
        label: '2. The 5 Well-Being Pillars',
        hasImage: false,
        hasCta: false,
        hasItems: true,
        hasPillarFields: true,
        hasPracticesField: true,
        itemsLabel: 'Well-Being Pillars (5)',
        defaultItems: [
          {
            tag: 'Cognitive Poise, Clarity & Attentional Architecture',
            title: 'Mental Well-Being',
            desc: 'Fostering deep mental tranquility and attentional hygiene. In an attention-scarce economy, mental well-being ensures executives maintain clear decision-making capacity and cognitive stamina without overwhelm.',
            metric: '+34% increase in strategic clarity',
            practicesText: '90-Minute Ultradian Deep Work rhythms without distraction\nCognitive detox and contextual communication hygiene\nMindful closure rituals to eliminate intrusive workday anxiety before sleep'
          },
          {
            tag: 'Affective Self-Regulation & Grounded Poise',
            title: 'Emotional Well-Being',
            desc: 'Leaders project their emotional weather onto the entire enterprise. Mastering affective self-regulation neutralizes panic cascades during high-stakes volatility and constructs psychological safety.',
            metric: '-42% drop in leadership burnout',
            practicesText: 'Real-time somatic emotional labelling and nervous system calming\nRadical psychological safety protocols in team post-mortems\nConstructive feedback architecture that preserves core self-worth'
          },
          {
            tag: 'Belonging, Camaraderie & Trust Networks',
            title: 'Social Well-Being',
            desc: 'Solitary achievements are fragile. High-performing cultures cultivate genuine camaraderie where team members support each other’s blindspots without corporate politics.',
            metric: '+28% faster cross-functional synergy',
            practicesText: 'Non-transactional connection circles that break departmental silos\nCross-generational bridge-building and empathetic listening\nShared celebratory milestones transcending individual KPIs'
          },
          {
            tag: 'Circadian Pacing, Mobility & Neuro-Nutrition',
            title: 'Physical Well-Being',
            desc: 'The brain is a biological organ. Executive decisions made under chronic sleep debt and metabolic crashes are quantitatively impaired. Physical vitality forms the bedrock of all organizational output.',
            metric: '-31% reduction in unplanned absenteeism',
            practicesText: 'Circadian light exposure and restorative sleep hygiene protocols\nDesk-side micro-mobility resets every 45 minutes to restore blood flow\nNeuro-nutrition guidelines to eliminate afternoon cognitive drops'
          },
          {
            tag: 'Financial Literacy, Stewardship & Freedom',
            title: 'Financial Well-Being',
            desc: 'Financial anxiety is a silent productivity assassin across all corporate income tiers. True financial well-being is the freedom from scarcity terror and alignment with long-term legacy.',
            metric: '+45% higher retention of high-potential talent',
            practicesText: 'Comprehensive corporate financial literacy and equity workshops\nDemystifying wealth psychology and strategic money management\nAligning financial goals with intrinsic purpose and family legacy'
          }
        ]
      },
      {
        key: 'engagement_outcomes',
        label: '3. Engagement Outcomes Strip (3 Items)',
        hasImage: false,
        hasCta: false,
        hideBodyCopy: true,
        disableAddRow: true,
        hasItems: true,
        itemsLabel: 'Outcome Pillars (3)',
        defaultItems: [
          { title: 'FOCUS ON ENGAGEMENT', desc: 'Keeps interest alive, promotes voluntary participation, and sparks lasting executive commitment.' },
          { title: 'STRATEGIES THAT DRIVE IMPACT', desc: 'Boosts productivity, sharpens memory retention, improves understanding, and builds speaker confidence.' },
          { title: 'SYNERGY & STRONG CULTURE', desc: 'Fosters camaraderie, increases collaboration across silos, and strengthens high-trust culture.' }
        ]
      },
      {
        key: 'key_themes_showcase',
        label: '4. The 12 Key Themes of Well-Being (Cards & Images)',
        hasImage: false,
        hasCta: false,
        hasItems: true,
        hasItemImage: true,
        itemsLabel: 'Key Themes (12)',
        defaultItems: KEY_THEMES.map((t) => ({ title: t.title, desc: t.desc, image: '' }))
      },
      {
        key: 'ethos_roi',
        label: '5. Why Strategic Investment in Well-Being?',
        hasImage: false,
        hasCta: false,
        hasItems: true,
        hasRoiTelemetry: true,
        itemsLabel: 'Strategic Investment Drivers & HUD Metrics',
        defaultItems: WELLBEING_INVESTMENT_PILLARS.map((p, idx) => {
          const telemetryDefaults = [
            { bigStat: '365 Days', kpi1Label: 'Intrinsic Alignment', kpi1Sub: 'Personal values translated into daily corporate execution metrics.', kpi1Val: '+38%', kpi2Label: 'Value Adoption Rate', kpi2Sub: 'Sustained cultural buy-in benchmark across executive cohorts.', kpi2Val: '92%' },
            { bigStat: '3.2× ROI', kpi1Label: 'Productivity Lift', kpi1Sub: 'Deep-work cognitive output increase across participating teams.', kpi1Val: '109%', kpi2Label: 'Sprint Completion', kpi2Sub: 'Measured delivery consistency across global leadership sprints.', kpi2Val: '97%' },
            { bigStat: '16 States', kpi1Label: 'Talent Retention Lift', kpi1Sub: 'Increase in retention across high-potential leadership tiers.', kpi1Val: '+45%', kpi2Label: 'Burnout Reduction', kpi2Sub: 'Measurable drop in chronic executive stress biomarkers.', kpi2Val: '-42%' },
            { bigStat: '9 Nations', kpi1Label: 'Engagement Lift', kpi1Sub: 'Voluntary, enthusiastic participation across enterprise offsites.', kpi1Val: '+64%', kpi2Label: 'Team Synergy', kpi2Sub: 'Faster cross-functional alignment and psychological safety.', kpi2Val: '+28%' }
          ];
          return { title: p.title, desc: p.desc, ...(telemetryDefaults[idx] || telemetryDefaults[0]) };
        })
      }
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
