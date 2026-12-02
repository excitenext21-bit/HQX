import React from 'react';
import {
  Play,
  LayoutDashboard,
  FileText,
  Sparkles,
  Image as ImageIcon,
  Globe,
  Mail,
  Phone,
  Eye,
  Save,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

export const ADMIN_TOUR_STEPS = [
  {
    id: 'dashboard',
    title: 'Welcome to HQX Admin CMS',
    badge: 'Step 1 • Overview',
    icon: LayoutDashboard,
    targetTab: 'dashboard',
    description:
      'Your Dashboard gives a live snapshot of all 15 website pages, enquiries inbox count, faculty members, books, and database connection status.',
    tips: [
      'Click any page card on the Dashboard or left sidebar to open its editor.',
      'Use Ctrl+F (or Cmd+F) anywhere in Admin to quickly search sidebar items.'
    ]
  },
  {
    id: 'pages-studio',
    title: 'Pages Studio (All 15 Website Pages)',
    badge: 'Step 2 • Page Builder',
    icon: FileText,
    targetTab: 'studio:home',
    description:
      'Every public page (Home, About Us, Founder, Why HQX, Team, Programs, Micro Courses, HappyU App, Podcast, Books, Contact) is managed from the Pages Studio sidebar.',
    tips: [
      'Click any page under Pages Studio to edit its Hero and every individual section.',
      'Sections can be expanded/collapsed or toggled Visible / Hidden without deleting content.'
    ]
  },
  {
    id: 'sections-editing',
    title: 'Editing Headlines, Cards, Stats & Visibility',
    badge: 'Step 3 • Section Controls',
    icon: Eye,
    targetTab: 'studio:leadership-deep-dive',
    description:
      'Inside each section accordion, edit Section Title, Subtitle, Body Copy, CTA Buttons, and repeatable rows (pillars, workshops, keynotes, testimonials, and stats).',
    tips: [
      'Use the Visible / Hidden pill in any section header to show or hide that section on the live site.',
      'Always click the floating "Save Page Changes" button at the bottom-right to publish your edits.'
    ]
  },
  {
    id: 'icons-media',
    title: 'Icon Library, 3D Vectors & Media Picker',
    badge: 'Step 4 • Visual Assets',
    icon: ImageIcon,
    targetTab: 'studio:happyu-app',
    description:
      'Update any image or icon visually without touching code. Choose from the searchable Icon Library modal, Isometric Icons, 3D Vector Artworks, or upload images.',
    tips: [
      'Click "Select Icon" or "Select 3D Vector" to pick an icon — the modal auto-closes on selection.',
      'Click "Upload" to add a new image or "Library" to reuse already-uploaded media.'
    ]
  },
  {
    id: 'seo-smm',
    title: 'SEO & Social Media (SMM) Studio',
    badge: 'Step 5 • Search & Social',
    icon: Globe,
    targetTab: 'studio:home',
    description:
      'Switch to the "SEO & Social Preview" tab at the top of any page in Pages Studio to configure Google search titles, descriptions, keywords, canonical URLs, and Open Graph share cards.',
    tips: [
      'Set Robots to "index, follow" for public search crawlability.',
      'Preview how your link looks on Google Search, LinkedIn, WhatsApp, and X before saving.'
    ]
  },
  {
    id: 'global-banners',
    title: 'Partners Marquee & Platform Banner',
    badge: 'Step 6 • Global Sections',
    icon: Sparkles,
    targetTab: 'global-banners',
    description:
      'Manage the "Trusted by Over 40+ Industry Titans" scrolling brand bar and the "Subscribe on your favourite Platform" dark footer banner from one place.',
    tips: [
      'Add or remove partner brand names, edit the banner copy, swap the mic background image, and update Spotify/YouTube/LinkedIn/X/Instagram URLs.'
    ]
  },
  {
    id: 'tools-settings',
    title: 'Enquiries Inbox & Contact Details',
    badge: 'Step 7 • Operations',
    icon: Mail,
    targetTab: 'inquiries',
    description:
      'Track incoming corporate & keynote booking requests in Enquiries Inbox, and keep phone numbers, email addresses, office address, and social links current in Contact & Socials.',
    tips: [
      'You can replay this walkthrough anytime from Tools & Settings → Help & Guide.'
    ]
  }
];

export default function AdminHelpGuidePanel({ onStartTour, onNavigate }) {
  return (
    <div className="space-y-6 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#18191D] border border-white/[0.08] rounded-2xl p-6">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400">HQX CMS Documentation</span>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white mt-1">
            Admin Help &amp; Walkthrough Guide
          </h2>
          <p className="text-xs text-white/55 mt-1 max-w-2xl leading-relaxed">
            Everything you need to manage all 15 website pages, images, icons, SEO/SMM tags, global banners, and booking enquiries.
          </p>
        </div>
        <button
          type="button"
          onClick={onStartTour}
          className="bg-amber-400 hover:bg-amber-300 text-[#111214] font-semibold text-xs px-5 py-2.5 rounded-xl flex items-center gap-2 transition-colors shrink-0 shadow-lg"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>Start Interactive Tour</span>
        </button>
      </div>

      {/* Quick 4-Step Publishing Workflow */}
      <div className="bg-[#18191D] border border-white/[0.08] rounded-xl p-5">
        <h3 className="text-sm font-semibold text-white mb-4">Quick Publishing Workflow</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {[
            { num: '01', title: 'Choose a Page', desc: 'Pick any page from Pages Studio in the left sidebar.' },
            { num: '02', title: 'Edit Text, Images & Icons', desc: 'Expand Hero or any section; click Upload, Library, or Select Icon.' },
            { num: '03', title: 'Configure SEO & SMM', desc: 'Open the SEO & Social Preview tab to set Meta Title, OG Image & Robots.' },
            { num: '04', title: 'Save Page Changes', desc: 'Click the floating "Save Page Changes" button at bottom-right to go live.' }
          ].map((step) => (
            <div key={step.num} className="bg-[#111214] border border-white/[0.07] rounded-xl p-4 space-y-1.5">
              <span className="font-mono text-[10px] font-bold text-amber-400">STEP {step.num}</span>
              <div className="font-semibold text-white">{step.title}</div>
              <p className="text-white/55 text-[11px] leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Detailed Feature Reference */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        {ADMIN_TOUR_STEPS.map((item) => {
          const StepIcon = item.icon;
          return (
            <div
              key={item.id}
              className="bg-[#18191D] border border-white/[0.08] rounded-xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-amber-400/15 border border-amber-400/25 text-amber-300 flex items-center justify-center shrink-0">
                      <StepIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase text-amber-400/90">{item.badge}</div>
                      <h4 className="text-sm font-semibold text-white">{item.title}</h4>
                    </div>
                  </div>
                </div>
                <p className="text-white/65 leading-relaxed">{item.description}</p>
                <ul className="space-y-1.5 pt-1">
                  {item.tips.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-white/55 text-[11px]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {onNavigate && item.targetTab && (
                <div className="pt-3 border-t border-white/[0.06] flex justify-end">
                  <button
                    type="button"
                    onClick={() => onNavigate(item.targetTab)}
                    className="inline-flex items-center gap-1.5 text-[11px] font-medium text-amber-300 hover:text-amber-200 transition-colors"
                  >
                    <span>Open Section</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
