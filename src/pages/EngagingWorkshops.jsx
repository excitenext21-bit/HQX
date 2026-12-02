import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Clock, Users, ArrowRight, Heart, Lightbulb, Target, Zap, BookOpen } from 'lucide-react';
import { useData } from '../context/DataContext';
import { getLucideIcon } from '../data/lucideIconLibrary';

export default function EngagingWorkshops() {
  const { getPageHero, getPageSection } = useData();
  const workshopsHero = getPageHero('engaging-workshops');
  const heroStatsSec = getPageSection('engaging-workshops', 'workshops_hero_stats');
  const catalogSec = getPageSection('engaging-workshops', 'workshops_catalog');
  const benefitsSec = getPageSection('engaging-workshops', 'workshop_benefits');
  const roundtableSec = getPageSection('engaging-workshops', 'roundtable_immersion');
  const bentoSec = getPageSection('engaging-workshops', 'workshop_bento_cards');
  const [isLightOn, setIsLightOn] = useState(true);
  const [hoveredWorkshop, setHoveredWorkshop] = useState(0);

  const defaultWorkshops = [
    {
      id: 'w1',
      title: 'Strategic Thinking & Performance Optimization',
      duration: 'Full Day (6 Hours)',
      target: 'Managers, Directors & Business Heads',
      summary: 'Enhance professional capabilities, eliminate execution bottlenecks, and align operational priorities with strategic long-term vision.',
      expertName: 'Ajay Srinivasan',
      expertRole: 'Seasoned Business Leader & Scale Strategist',
      expertImage: '/team/ajay-srinivasan.webp'
    },
    {
      id: 'w2',
      title: 'Mindfulness, Self-Compassion & Stress Resilience',
      duration: 'Half Day (3.5 Hours)',
      target: 'High-Stress Corporate Teams & Fast-Growth Pods',
      summary: 'Autonomic nervous system regulation, vagal tone activation, mindfulness techniques, and clinical burnout prevention.',
      expertName: 'Carolin Nytra',
      expertRole: 'Olympic Hurdler & Holistic Well-Being Advocate',
      expertImage: '/team/carolin-nytra.webp'
    },
    {
      id: 'w3',
      title: 'Grit, Composure & Championship Team Dynamics',
      duration: 'Half Day or Full Day',
      target: 'Sales Teams, Operations & Project Leads',
      summary: 'Lessons from international sports podiums on bouncing back from immediate setbacks, maintaining composure, and clutch execution.',
      expertName: 'Rupinder Singh',
      expertRole: 'Olympic Field Hockey Star & Gold Medalist',
      expertImage: '/team/rupinder-singh.webp'
    },
    {
      id: 'w4',
      title: 'Conscious Parenting & Work-Life Harmony',
      duration: 'Half Day (3 Hours)',
      target: 'Working Parents & Diversity Employee Resource Groups',
      summary: 'Navigating executive pressure while showing up emotionally grounded for modern children without guilt or generational friction.',
      expertName: 'Soha Ali Khan',
      expertRole: 'Author & Modern Parenting Mentor',
      expertImage: '/team/soha-ali-khan.webp'
    },
    {
      id: 'w5',
      title: 'Industrial Mindful Leadership & Personnel Care',
      duration: 'Full Day (6 Hours)',
      target: 'HR Leaders, Plant Managers & Division Heads',
      summary: 'Evidence-based frameworks from Warwick & Yale on cultivating psychological safety, labor harmony, and positive work culture.',
      expertName: 'Meera Chauhan',
      expertRole: 'Director at Tricolite | Warwick & Yale Fellow',
      expertImage: '/team/meera-chauhan.webp'
    },
    {
      id: 'w6',
      title: 'Corporate Movement, Posture & Energy Architecture',
      duration: 'Half Day (3 Hours)',
      target: 'All Corporate Employees & Desk-Bound Workers',
      summary: 'Fit Panda holistic movement routines, desk-side mobility drills, somatic resets, and metabolic energy sustainment.',
      expertName: 'Parvej Mantrri',
      expertRole: 'Fit Panda Founder & Celebrity Fitness Coach',
      expertImage: '/team/parvej-mantrri.webp'
    },
    {
      id: 'w7',
      title: 'Enterprise AI Governance & High-Trust Sales Leadership',
      duration: 'Half Day (3 Hours)',
      target: 'CXOs, Enterprise Sales Leaders & Governance Heads',
      summary: 'Graph-native AI clarity, financial leakage prevention, and 25+ years of enterprise leadership wisdom for building resilient high-trust teams.',
      expertName: 'Arjun Khanna',
      expertRole: 'Founder & CEO, IntegrityX.ai | 25+ Yrs Enterprise Leadership',
      expertImage: '/team/arjun-khanna.jpg'
    },
    {
      id: 'w8',
      title: 'Cognitive Reframing, Emotional Poise & Trauma-Informed Resilience',
      duration: 'Half Day (3.5 Hours)',
      target: 'Senior Executives, People Leaders & High-Stress Professional Teams',
      summary: 'Evidence-based cognitive restructuring, nervous system stabilization, emotional agility in high-stakes negotiations, and clinical strategies to dismantle systemic burnout.',
      expertName: 'Neha Dubey',
      expertRole: 'Psychotherapist | Alumna School of Psychotherapy, Regent’s College London | Worked at Guy’s Hospital and LACAP, London',
      expertImage: '/team/neha-dubey.jpg'
    }
  ];

  const workshops = catalogSec?.extra_json?.items?.length
    ? catalogSec.extra_json.items.map((item, idx) => {
        const fb = defaultWorkshops[idx % defaultWorkshops.length];
        return {
          ...fb,
          id: item.id || `w-${idx + 1}`,
          title: item.title || fb.title,
          duration: item.duration || fb.duration,
          target: item.target || fb.target,
          summary: item.desc || fb.summary,
          expertName: item.expertName || fb.expertName,
          expertRole: item.expertRole || fb.expertRole,
          expertImage: item.image || fb.expertImage
        };
      })
    : defaultWorkshops;

  const safeWorkshop = workshops[hoveredWorkshop] || workshops[0];

  const heroStats = heroStatsSec?.extra_json?.items?.length
    ? heroStatsSec.extra_json.items
    : [
        { value: '08', title: 'Interactive Corporate Masterclasses' },
        { value: 'HALF & FULL', title: 'Day Live Formats' },
        { value: '12+', title: 'Champions & CXO Mentors' },
        { value: 'LIVE', title: 'Actionable Toolkits' }
      ];

  const benefitItems = benefitsSec?.extra_json?.items?.length
    ? benefitsSec.extra_json.items
    : [
        { title: 'PRODUCTIVITY FOCUSED', desc: 'Interactive sessions designed specifically to improve day-to-day productivity and eliminate operational drag.' },
        { title: 'HOLISTIC WELL-BEING TOOLKIT', desc: 'Focus areas include mindfulness, positive psychology, self-care, self-compassion, finding purpose, and stress management.' },
        { title: 'ACTIONABLE STRATEGIES', desc: 'Every participant leaves with a concrete personal toolkit and repeatable strategies for sustained overall well-being.' }
      ];

  const blueprintMetrics = roundtableSec?.extra_json?.items?.length
    ? roundtableSec.extra_json.items
    : [
        { value: '250K+', title: 'Professionals' },
        { value: '25+ Yrs', title: 'Stewardship' },
        { value: '10', title: 'Core Levers' }
      ];

  const bentoCards = bentoSec?.extra_json?.items?.length
    ? bentoSec.extra_json.items
    : [
        { title: 'Mental Health & Emotions', desc: 'Embracing self-care, clear boundaries, and emotional regulation to navigate high-pressure roles with calm resilience.' },
        { title: 'Energy & Fitness', desc: 'Misogi-inspired renewal rituals, restful recovery, and movement habits that sustain vitality across demanding sprints.' },
        { title: 'Mindset & Daily Habits', desc: 'Kaizen micro-rituals, gratitude journaling, and steady adaptability turning intentional daily steps into excellence.' },
        { title: 'Work & Minimalism', desc: 'Balancing firm leadership with approachability, setting clear boundaries, and curating what truly adds value.' }
      ];

  return (
    <div className="min-h-screen bg-hq-white text-hq-black">
      {/* Hero Section: About Us Editorial Split Layout + Interactive Light Bulb Toggle */}
      <section
        className={`text-white min-h-[100svh] lg:h-[100svh] lg:min-h-[560px] lg:max-h-[1080px] flex flex-col justify-between pt-20 sm:pt-24 pb-0 border-b border-white/10 relative overflow-hidden w-full transition-colors duration-700 ${
          isLightOn ? 'bg-[#121315]' : 'bg-[#070809]'
        }`}
      >
        {/* Dynamic Ambient Light Illumination From Right-Side Bulb */}
        <motion.div
          animate={{ opacity: isLightOn ? 1 : 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="absolute inset-0 pointer-events-none"
        >
          <div className="absolute top-[12%] right-[12%] w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(255,206,0,0.22)_0%,rgba(255,138,43,0.10)_35%,rgba(0,0,0,0)_72%)] blur-[30px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_46%,rgba(255,214,102,0.09)_0%,transparent_58%)]" />
        </motion.div>

        {/* Left Side Vertical Text (Matching About Us Hero Style) */}
        <div className="hidden lg:flex absolute left-3 sm:left-6 lg:left-8 xl:left-12 inset-y-0 z-20 flex-col justify-center items-center pointer-events-none select-none">
          <div
            className="flex items-center gap-3 sm:gap-4"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          >
            <span className="font-display text-[15px] sm:text-xs lg:text-sm font-bold tracking-[0.3em] uppercase text-hq-yellow drop-shadow-md">
              {workshopsHero?.eyebrow || 'ENGAGING WORKSHOPS'}
            </span>
            <span className="w-px h-8 sm:h-14 bg-white/25" />
          </div>
        </div>

        {/* Framing Container: Exact Alignment with About Us Hero */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10 flex-1 flex items-center py-3 sm:py-4 min-h-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center w-full">
            {/* Left Column: About Us Style Editorial Content (Existing Content Only) */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="max-w-md">
                <h1
                  style={{ fontFamily: '"Geist", Arial, sans-serif', fontWeight: 300 }}
                  className="font-display text-[22px] sm:text-[27px] md:text-[32px] lg:text-[38px] font-light tracking-tight text-white leading-[1.15] mb-5"
                >
                  {workshopsHero?.title || 'Engaging'} <br />
                  <span
                    style={{ fontFamily: '"Geist", Arial, sans-serif' }}
                    className="text-hq-yellow font-normal"
                  >
                    {workshopsHero?.highlight || 'Workshops'}
                  </span>
                </h1>

                <p className="font-body text-sm sm:text-base text-white/80 font-light leading-relaxed mb-8">
                  {workshopsHero?.subtitle || 'Interactive Corporate Workshops designed to enhance professional skills and organizational effectiveness. Focusing on strategic thinking, resilience development, performance optimization, leadership skills, effective communication, and stress management.'}
                </p>

                <div className="pt-2">
                  <a
                    href={workshopsHero?.cta_primary_link || '#workshops-catalog'}
                    className="group relative inline-flex items-center justify-between gap-8 py-3 px-1.5 font-display font-medium text-[11px] tracking-[0.2em] text-white hover:text-hq-yellow transition-colors duration-300 uppercase"
                  >
                    {/* Top border line */}
                    <span className="absolute top-0 right-0 w-full group-hover:w-1/4 h-[1px] bg-white/60 group-hover:bg-hq-yellow transition-all duration-300 ease-out pointer-events-none" />

                    <span className="relative z-10 font-semibold tracking-widest">{workshopsHero?.cta_primary_label || 'RESERVE WORKSHOP'}</span>

                    <svg
                      className="w-[19px] h-[9.5px] inline-block transition-transform duration-300 group-hover:translate-x-1.5 flex-shrink-0"
                      viewBox="0 0 20 10"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <line x1="0" y1="5" x2="20" y2="5" stroke="currentColor" strokeWidth="1.2" />
                      <polyline points="15 1, 20 5, 15 9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>

                    {/* Bottom border line */}
                    <span className="absolute bottom-0 right-0 w-full group-hover:w-1/4 h-[1px] bg-white/60 group-hover:bg-hq-yellow transition-all duration-300 ease-out pointer-events-none" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Hanging Edison Light Bulb + On/Off Toggle */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center relative">
              {/* Subtle Vertical Editorial Watermark Behind Bulb (Matching Reference Concept) */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute left-2 lg:left-4 top-1/2 -translate-y-1/2 font-display text-5xl lg:text-6xl font-bold tracking-tight text-white/[0.04] pointer-events-none select-none"
                style={{ writingMode: 'vertical-rl', transform: 'translateY(-50%) rotate(180deg)' }}
              >
                Workshops.
              </div>

              {/* Clickable Vintage Edison Glass Bulb */}
              <div
                onClick={() => setIsLightOn((prev) => !prev)}
                role="button"
                tabIndex={0}
                aria-label={isLightOn ? 'Turn bulb light off' : 'Turn bulb light on'}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setIsLightOn((prev) => !prev);
                  }
                }}
                className="relative cursor-pointer select-none group flex flex-col items-center"
              >
                {/* Volumetric Halo Behind Glass Bulb When ON */}
                <motion.div
                  animate={{
                    opacity: isLightOn ? [0.78, 0.95, 0.78] : 0,
                    scale: isLightOn ? [0.97, 1.03, 0.97] : 0.85
                  }}
                  transition={{
                    opacity: { duration: 3.6, repeat: isLightOn ? Infinity : 0, ease: 'easeInOut' },
                    scale: { duration: 3.6, repeat: isLightOn ? Infinity : 0, ease: 'easeInOut' }
                  }}
                  className="absolute top-[38%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 sm:w-64 sm:h-64 rounded-full bg-[radial-gradient(circle,rgba(255,220,120,0.45)_0%,rgba(255,140,40,0.20)_45%,transparent_75%)] blur-2xl pointer-events-none"
                />

                {/* Photorealistic Transparent-BG Hanging Edison Bulb + Complete Holder & Thick Yellow Wire */}
                <div className="relative z-10 h-[270px] sm:h-[320px] lg:h-[calc(100vh-250px)] lg:min-h-[260px] lg:max-h-[400px] aspect-[3/4] w-auto flex items-center justify-center">
                  {/* Thick Yellow Pendant Wire Coming From Top + Complete Stepped Matte Holder Cap */}
                  <div
                    aria-hidden="true"
                    className="absolute bottom-full left-[33.09%] w-[33.82%] -mb-[3px] flex flex-col items-center pointer-events-none z-20"
                  >
                    {/* Desktop: Thick Yellow Wire Extending All the Way to Top of Hero */}
                    <div
                      className={`hidden lg:block w-[9px] h-[45vh] transition-all duration-500 shadow-[0_0_16px_rgba(255,206,0,0.22)] ${
                        isLightOn
                          ? 'bg-gradient-to-r from-[#B89000] via-[#FFCE00] to-[#6E5400]'
                          : 'bg-gradient-to-r from-[#594600] via-[#9C7B00] to-[#3B2E00]'
                      }`}
                    />
                    {/* Mobile/Tablet: Short Pendant Yellow Wire Above Bulb Holder */}
                    <div
                      className={`lg:hidden w-[8px] h-12 rounded-t-full transition-all duration-500 ${
                        isLightOn
                          ? 'bg-gradient-to-r from-[#B89000] via-[#FFCE00] to-[#6E5400]'
                          : 'bg-gradient-to-r from-[#594600] via-[#9C7B00] to-[#3B2E00]'
                      }`}
                    />

                    {/* Sculpted Matte Holder Cap Matching Socket Cylindrical Shading */}
                    <svg
                      viewBox="0 0 120 42"
                      className="w-full h-auto block"
                      preserveAspectRatio="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <defs>
                        <linearGradient id="holderCapShading" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#121212" />
                          <stop offset="12%" stopColor="#2D2E29" />
                          <stop offset="30%" stopColor="#1B1A15" />
                          <stop offset="50%" stopColor="#10110C" />
                          <stop offset="75%" stopColor="#1A1B16" />
                          <stop offset="89%" stopColor="#2B2C27" />
                          <stop offset="100%" stopColor="#545454" />
                        </linearGradient>
                        <linearGradient id="strainCollarShading" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#1A1A1A" />
                          <stop offset="28%" stopColor="#3B3C38" />
                          <stop offset="60%" stopColor="#181915" />
                          <stop offset="100%" stopColor="#4A4A4A" />
                        </linearGradient>
                      </defs>

                      {/* Strain-Relief Cable Grip Collar */}
                      <path
                        d="M 48 0 L 72 0 L 74 11 L 46 11 Z"
                        fill="url(#strainCollarShading)"
                      />
                      {/* Stepped Top Ring */}
                      <rect x="34" y="10" width="52" height="7" rx="3" fill="url(#strainCollarShading)" />
                      {/* Domed / Tapered Socket Top Shoulder Matching Exact Socket Width */}
                      <path
                        d="M 14 17 C 14 15, 22 14, 34 14 L 86 14 C 98 14, 106 15, 106 17 L 120 34 L 120 42 L 0 42 L 0 34 Z"
                        fill="url(#holderCapShading)"
                      />
                      {/* Subtle Bevel Line */}
                      <line x1="2" y1="34" x2="118" y2="34" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
                    </svg>
                  </div>

                  {/* OFF-state transparent cutout */}
                  <img
                    src="/images/workshops-bulb-off.png"
                    alt="Vintage Edison Light Bulb Switched Off"
                    className="w-full h-full object-contain drop-shadow-[0_24px_45px_rgba(0,0,0,0.7)] pointer-events-none"
                  />

                  {/* ON-state glowing tungsten filament transparent cutout */}
                  <motion.img
                    src="/images/workshops-bulb-on.png"
                    alt="Vintage Edison Light Bulb Illuminated"
                    animate={{ opacity: isLightOn ? 1 : 0 }}
                    transition={{ duration: 0.45, ease: 'easeInOut' }}
                    className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                  />
                </div>
              </div>

              {/* Interactive Light ON/OFF Toggle Control */}
              <div className="mt-2 relative z-20 flex items-center gap-3">
                <button
                  type="button"
                  role="switch"
                  aria-checked={isLightOn}
                  aria-label={isLightOn ? 'Turn light off' : 'Turn light on'}
                  onClick={() => setIsLightOn((prev) => !prev)}
                  className={`inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full border backdrop-blur-md transition-all duration-300 cursor-pointer ${
                    isLightOn
                      ? 'bg-white/[0.08] border-hq-yellow/50 text-white shadow-[0_0_24px_rgba(255,206,0,0.18)]'
                      : 'bg-white/[0.04] border-white/15 text-white/70 hover:border-white/30'
                  }`}
                >
                  <Lightbulb
                    className={`w-4 h-4 stroke-[1.5] transition-colors ${
                      isLightOn ? 'text-hq-yellow' : 'text-white/45'
                    }`}
                  />
                  <span
                    className={`w-10 h-5 rounded-full p-0.5 flex items-center transition-colors duration-300 ${
                      isLightOn ? 'bg-hq-yellow justify-end' : 'bg-white/20 justify-start'
                    }`}
                  >
                    <span className="w-4 h-4 rounded-full bg-black shadow-sm transition-transform" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* DOCKED STATS & REPUTATION STRIP (MATCHING ABOUT US HERO SECTION) */}
        <div className="w-full bg-[#0A0A0A]/95 text-white/80 py-3.5 sm:py-4 px-6 border-t border-white/10 overflow-hidden relative z-20 hero-docked-strip">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 sm:gap-4 text-[13px] font-mono uppercase tracking-widest">
            {heroStats.map((stat, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && <span className="text-white/20 hidden md:inline">•</span>}
                <div className="flex items-center gap-2">
                  <span className="text-hq-yellow font-bold">{stat.value}</span>
                  <span className="text-white/70">{stat.title || stat.label}</span>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Workshop Catalog (Dedicated Chapters Editorial Split Style) */}
      {catalogSec?.is_visible !== false && (
      <section id="workshops-catalog" className="py-20 sm:py-24 px-6 md:px-12 bg-[#FAF8F5] dark:bg-[#0E0F12] border-b border-black/10">
        <div className="max-w-7xl mx-auto">
          {/* Header Row: Dual-Tone Title & Top Narrative */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-10 sm:mb-12 pb-6 border-b border-black/10">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#0A0A0A] dark:text-white leading-[1.08]">
                {catalogSec?.title || 'Interactive Corporate'} <br />
                <span className="text-[#666666] dark:text-white/60 font-light">{catalogSec?.subtitle || 'Workshop Catalog'}</span>
              </h2>
            </div>
            <p className="font-body text-sm sm:text-base text-hq-black/65 max-w-md font-light leading-relaxed lg:pb-1">
              {catalogSec?.body_text || 'Led directly by world champions, C-suite veterans, and licensed well-being practitioners from the HQX advisory faculty.'}
            </p>
          </div>

          {/* 2-Column Split: Interactive Stacked Rows (Left) & Cross-Fading Faculty Showcase (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: 6 Interactive Workshop Rows */}
            <div className="lg:col-span-7 flex flex-col divide-y divide-black/10 border-b border-black/10">
              {workshops.map((w, idx) => {
                const isActive = hoveredWorkshop === idx;
                return (
                  <button
                    key={w.id}
                    type="button"
                    onMouseEnter={() => setHoveredWorkshop(idx)}
                    onFocus={() => setHoveredWorkshop(idx)}
                    onClick={() => {
                      setHoveredWorkshop(idx);
                      document.getElementById('workshop-framework')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`group py-4 sm:py-5 px-4 -mx-4 rounded-2xl flex items-center justify-between gap-4 text-left transition-all duration-300 cursor-pointer ${
                      isActive ? 'bg-black/[0.03]' : 'hover:bg-black/[0.015]'
                    }`}
                  >
                    <div className="flex items-center gap-4 sm:gap-5 min-w-0">
                      <div className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden shrink-0 transition-all duration-300 ${
                        isActive ? 'scale-105 shadow-md' : ''
                      }`}>
                        <img src={w.expertImage} alt={w.expertName} className="w-full h-full object-cover object-top" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className={`font-display text-base sm:text-lg lg:text-xl font-semibold tracking-tight transition-colors duration-300 ${
                            isActive ? 'text-hq-black font-bold' : 'text-hq-black group-hover:text-hq-black'
                          }`}>
                            {w.title}
                          </h3>
                          {isActive && (
                            <span className="w-2 h-2 rounded-full bg-hq-yellow hidden sm:inline-block animate-pulse shrink-0" />
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center text-sm font-body font-medium text-hq-black/80 group-hover:text-hq-black shrink-0 ml-2">
                      <span className={`inline-block transition-transform duration-300 ${
                        isActive ? 'translate-x-1.5' : 'group-hover:translate-x-1.5'
                      }`}>→</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Column: Dynamic Photographic Faculty Showcase Card */}
            <div className="lg:col-span-5 h-full flex items-center justify-center">
              <div className="relative w-full h-[380px] sm:h-[440px] lg:h-[490px] rounded-[32px] overflow-hidden shadow-2xl bg-[#14151B] group">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={hoveredWorkshop}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="absolute inset-0 w-full h-full"
                  >
                    <img
                      src={safeWorkshop.expertImage}
                      alt={safeWorkshop.expertName}
                      className="w-full h-full object-cover object-top filter contrast-105 brightness-95"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent pointer-events-none" />
                    <div className="absolute bottom-6 left-6 right-6 z-10 text-white">
                      <div className="font-display text-xl sm:text-2xl font-bold leading-snug mb-1">
                        {safeWorkshop.expertName}
                      </div>
                      <div className="text-[15px] font-mono text-hq-yellow/90 mb-2">
                        {safeWorkshop.expertRole}
                      </div>
                      <p className="font-body text-xs sm:text-sm text-white/80 font-light line-clamp-2 mb-4">
                        {safeWorkshop.summary}
                      </p>
                      <div className="flex flex-wrap items-center gap-3">
                        <Link
                          to={catalogSec?.cta_link || '/contact'}
                          className="inline-flex items-center gap-2 bg-hq-yellow text-hq-black font-display text-[15px] uppercase tracking-widest px-5 py-2.5 rounded-full hover:bg-white transition-colors font-semibold"
                        >
                          <span>{catalogSec?.cta_label || 'Inquire Workshop'}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-hq-black/85 border border-white/15 text-[10px] font-mono uppercase tracking-widest text-hq-yellow">
                          <Clock className="w-3 h-3 stroke-[1.5]" />
                          {safeWorkshop.duration}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* 3 Core Benefits Feature Strip (Below Workshop Catalog, Black Background) */}
      {benefitsSec?.is_visible !== false && (
      <section className="relative bg-black text-white overflow-hidden border-t border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 sm:py-14 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x md:divide-white/10">
            {benefitItems.slice(0, 3).map((b, idx) => {
              const IconComp = getLucideIcon(b.iconKey, [Target, Heart, Zap][idx] || Sparkles);
              const padCls = idx === 0 ? 'md:pr-8' : idx === 1 ? 'md:px-8' : 'md:pl-8';
              return (
                <div key={idx} className={`text-left ${padCls} flex items-start gap-4 group`}>
                  <IconComp className="w-8 h-8 text-white/80 group-hover:text-hq-yellow shrink-0 stroke-[1.2] mt-0.5 transition-colors" />
                  <div>
                    <h3 className="font-display text-xs sm:text-[15px] font-bold uppercase tracking-wider text-white mb-1.5 group-hover:text-hq-yellow transition-colors">
                      {b.title}
                    </h3>
                    <p className="font-body text-xs text-white/55 font-light leading-relaxed">
                      {b.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      )}

      {/* HQ Functional Enhancement Model Bento Section (Grounded in Happiness Decoded PDF) */}
      {roundtableSec?.is_visible !== false && (
      <section id="workshop-framework" className="py-20 sm:py-24 px-6 md:px-12 bg-[#141414] text-white">
        <div className="max-w-7xl mx-auto">
          {/* Top Header Row: Heading & CTA (Left) + Description & 3 Key Metrics (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-12 sm:mb-14">
            <div className="lg:col-span-6">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-hq-yellow font-semibold block mb-3">
                {roundtableSec?.subtitle || 'Happiness Decoded Blueprint'}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-[1.1] mb-7 max-w-xl">
                {roundtableSec?.title || 'Transform teams with applied eudaimonic science.'}
              </h2>
              <Link
                to={roundtableSec?.cta_link || '/books'}
                className="inline-flex items-center gap-2.5 bg-hq-yellow text-[#0A0A0A] font-display text-xs sm:text-sm font-semibold px-7 py-3.5 rounded-full hover:bg-white transition-colors"
              >
                <span>{roundtableSec?.cta_label || 'Read Book Excerpt'}</span>
                <BookOpen className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-6 lg:pt-2">
              <p className="font-body text-sm sm:text-base text-white/70 font-light leading-relaxed mb-8 max-w-xl">
                {roundtableSec?.body_text || 'Grounded in Manny Anchan’s Happiness Decoded & the HQ Functional Enhancement Model, every workshop turns small, intentional daily shifts into sustained workplace clarity and resilience.'}
              </p>

              <div className="grid grid-cols-3 gap-6 max-w-lg">
                {blueprintMetrics.slice(0, 3).map((m, idx) => (
                  <div key={idx}>
                    <div className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                      {m.value}
                    </div>
                    <div className="font-body text-xs sm:text-sm text-white/55 mt-1">
                      {m.title}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom 3-Column Bento Grid: 2 Cards Left + Tall Visual Center + 2 Cards Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left Column: 2 Stacked Cards */}
            <div className="lg:col-span-4 flex flex-col gap-5">
              {bentoCards.slice(0, 2).map((card, idx) => {
                const IconComp = getLucideIcon(card.iconKey, idx === 0 ? Heart : Zap);
                return (
                  <div key={idx} className="flex-1 bg-[#1D1E20] border border-white/[0.06] hover:border-hq-yellow/30 rounded-2xl p-7 sm:p-8 flex flex-col items-center justify-center text-center transition-colors">
                    <div className="w-11 h-11 rounded-full bg-hq-yellow/10 border border-hq-yellow/25 text-hq-yellow flex items-center justify-center mb-4">
                      <IconComp className="w-5 h-5 stroke-[1.75]" />
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-white mb-2.5">
                      {card.title}
                    </h3>
                    <p className="font-body text-xs sm:text-sm text-white/60 font-light leading-relaxed max-w-xs">
                      {card.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Center Column: Tall Framed Workshop Showcase Card */}
            <div className="lg:col-span-4 bg-[#1D1E20] border border-white/[0.06] rounded-2xl p-4 sm:p-5 flex flex-col justify-between min-h-[380px] lg:min-h-0">
              <div className="text-[15px] font-mono uppercase tracking-[0.18em] text-white/40 mb-3 px-1 flex items-center justify-between">
                <span>HQ Functional Model</span>
                <span className="text-hq-yellow">Live Immersion</span>
              </div>

              <div className="relative flex-1 rounded-xl overflow-hidden bg-black min-h-[260px]">
                <img
                  src={roundtableSec?.image_url || '/images/hero_showcase/manny_roundtable_engagement.jpg'}
                  alt="Manny Anchan leading an interactive HQX corporate workshop"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3.5 left-4 right-4 text-left">
                  <div className="font-display text-sm font-semibold text-white">
                    {bentoSec?.title || 'Authentic Dialogue & Gratitude Journals'}
                  </div>
                  <div className="font-body text-xs text-white/65">
                    {bentoSec?.subtitle || 'From “Happiness Decoded” • Ch. 1–10'}
                  </div>
                </div>
              </div>

              {/* Subtle Bottom Rhythm Bar */}
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-2 text-[15px] font-mono text-white/45 px-1">
                <span>Mindset</span>
                <span className="h-1 flex-1 rounded-full bg-white/10 overflow-hidden">
                  <span className="block h-full w-2/3 bg-hq-yellow rounded-full" />
                </span>
                <span className="text-hq-yellow">Kaizen</span>
              </div>
            </div>

            {/* Right Column: 2 Stacked Cards */}
            <div className="lg:col-span-4 flex flex-col gap-5">
              {bentoCards.slice(2, 4).map((card, idx) => {
                const IconComp = getLucideIcon(card.iconKey, idx === 0 ? Target : Users);
                return (
                  <div key={idx} className="flex-1 bg-[#1D1E20] border border-white/[0.06] hover:border-hq-yellow/30 rounded-2xl p-7 sm:p-8 flex flex-col items-center justify-center text-center transition-colors">
                    <div className="w-11 h-11 rounded-full bg-hq-yellow/10 border border-hq-yellow/25 text-hq-yellow flex items-center justify-center mb-4">
                      <IconComp className="w-5 h-5 stroke-[1.75]" />
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-white mb-2.5">
                      {card.title}
                    </h3>
                    <p className="font-body text-xs sm:text-sm text-white/60 font-light leading-relaxed max-w-xs">
                      {card.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      )}
    </div>
  );
}
