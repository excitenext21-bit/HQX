import React from 'react';
import {
  Layout,
  Layers,
  Mail,
  Users,
  Image as ImageIcon,
  Sparkles,
  ArrowUpRight,
  Database,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { useData, INITIAL_PAGE_HEROES } from '../../context/DataContext';

export default function AdminDashboardPanel({ onNavigate }) {
  const {
    inquiries,
    pageHeroes,
    pageContents,
    pageIcons,
    faculty,
    courses,
    podcasts,
    books,
    engagements,
    mediaLibrary,
    apiConnected
  } = useData();

  const pendingCount = inquiries.filter((i) => !i.status || i.status === 'Pending').length;
  const heroCount = Object.keys({ ...INITIAL_PAGE_HEROES, ...pageHeroes }).length;

  const stats = [
    {
      label: 'Pending Enquiries',
      value: pendingCount,
      sub: `${inquiries.length} total leads`,
      accent: 'from-amber-400 to-orange-500',
      tab: 'inquiries',
      icon: Mail
    },
    {
      label: 'Page Heroes',
      value: heroCount,
      sub: 'All routes configurable',
      accent: 'from-blue-400 to-indigo-500',
      tab: 'heroes',
      icon: Layout
    },
    {
      label: 'Content Sections',
      value: pageContents.length,
      sub: `${pageIcons.length} mapped icons`,
      accent: 'from-emerald-400 to-teal-500',
      tab: 'contents',
      icon: Layers
    },
    {
      label: 'Faculty & Assets',
      value: faculty.length,
      sub: `${courses.length} courses • ${mediaLibrary.length} media`,
      accent: 'from-pink-400 to-rose-500',
      tab: 'team',
      icon: Users
    }
  ];

  const quickModules = [
    { id: 'heroes', title: 'Hero Sections', desc: 'Edit headlines, CTAs & hero media per page', icon: Layout, color: 'text-blue-400' },
    { id: 'contents', title: 'Page Contents', desc: 'Manage section copy & visibility toggles', icon: Layers, color: 'text-emerald-400' },
    { id: 'media', title: 'Media & Images', desc: 'Upload & organize Hostinger media assets', icon: ImageIcon, color: 'text-purple-400' },
    { id: 'icons', title: 'Page Icons', desc: 'Configure Lucide, SVG & image icons', icon: Sparkles, color: 'text-amber-400' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">Workspace Overview</h2>
          <p className="text-xs text-white/50 mt-1">
            Headless content, media, hero, icon, and enquiry operations for HQX Global.
          </p>
        </div>

        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-[11px] font-mono border ${
          apiConnected
            ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'
            : 'bg-amber-500/10 text-amber-300 border-amber-500/25'
        }`}>
          <Database className="w-3.5 h-3.5" />
          <span>{apiConnected ? 'Hostinger MySQL Connected' : 'Local Preview Mode'}</span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <button
              key={s.label}
              type="button"
              onClick={() => onNavigate(s.tab)}
              className="group text-left bg-[#18191D] hover:bg-[#1E2025] border border-white/[0.08] hover:border-white/20 rounded-xl p-4 transition-all relative overflow-hidden"
            >
              <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${s.accent} opacity-80`} />
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-medium text-white/55">{s.label}</span>
                <Icon className="w-4 h-4 text-white/40 group-hover:text-white transition-colors" />
              </div>
              <div className="text-2xl font-semibold text-white tracking-tight">{s.value}</div>
              <div className="text-[11px] text-white/45 mt-1 flex items-center justify-between">
                <span>{s.sub}</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Quick Access & Recent Enquiries */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Quick Modules */}
        <div className="lg:col-span-5 bg-[#18191D] border border-white/[0.08] rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white">Core CMS Modules</h3>
            <span className="text-[10px] font-mono text-white/40 uppercase">Quick Jump</span>
          </div>
          <div className="space-y-2.5">
            {quickModules.map((m) => {
              const Icon = m.icon;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onNavigate(m.id)}
                  className="w-full text-left flex items-center justify-between gap-3 p-3 rounded-lg bg-[#111214]/70 hover:bg-[#22242A] border border-white/[0.06] transition-colors group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-white/[0.05] flex items-center justify-center shrink-0">
                      <Icon className={`w-4 h-4 ${m.color}`} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-white truncate">{m.title}</div>
                      <div className="text-[11px] text-white/45 truncate">{m.desc}</div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-white/30 group-hover:text-white shrink-0" />
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-white/[0.07] grid grid-cols-3 gap-2 text-center">
            <div className="p-2 rounded-lg bg-[#111214]/50">
              <div className="text-sm font-semibold text-white">{engagements.length}</div>
              <div className="text-[10px] text-white/45">Engagements</div>
            </div>
            <div className="p-2 rounded-lg bg-[#111214]/50">
              <div className="text-sm font-semibold text-white">{podcasts.length}</div>
              <div className="text-[10px] text-white/45">Podcasts</div>
            </div>
            <div className="p-2 rounded-lg bg-[#111214]/50">
              <div className="text-sm font-semibold text-white">{books.length}</div>
              <div className="text-[10px] text-white/45">Books</div>
            </div>
          </div>
        </div>

        {/* Recent Enquiries Timeline */}
        <div className="lg:col-span-7 bg-[#18191D] border border-white/[0.08] rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white">Recent Contact Enquiries</h3>
            <button
              type="button"
              onClick={() => onNavigate('inquiries')}
              className="text-[11px] text-white/60 hover:text-white flex items-center gap-1"
            >
              <span>Open Inbox</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {inquiries.length === 0 ? (
            <div className="py-12 text-center text-xs text-white/40">No enquiries recorded yet.</div>
          ) : (
            <div className="space-y-2.5">
              {inquiries.slice(0, 5).map((inq) => (
                <div
                  key={inq.id}
                  onClick={() => onNavigate('inquiries')}
                  className="cursor-pointer flex items-center justify-between gap-4 p-3 rounded-lg bg-[#111214]/70 hover:bg-[#22242A] border border-white/[0.06] transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className={`w-1 h-8 rounded-full shrink-0 ${
                      inq.status === 'Resolved'
                        ? 'bg-emerald-400'
                        : inq.status === 'Contacted'
                        ? 'bg-blue-400'
                        : 'bg-amber-400'
                    }`} />
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-white truncate">
                        {inq.name} {inq.company ? <span className="text-white/45 font-normal">• {inq.company}</span> : null}
                      </div>
                      <div className="text-[11px] text-white/45 truncate">
                        {inq.program || 'General Inquiry'} • {inq.email}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                      inq.status === 'Resolved'
                        ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'
                        : inq.status === 'Contacted'
                        ? 'bg-blue-500/10 text-blue-300 border-blue-500/25'
                        : 'bg-amber-500/10 text-amber-300 border-amber-500/25'
                    }`}>
                      {inq.status === 'Resolved' ? <CheckCircle2 className="w-2.5 h-2.5 inline mr-1" /> : <Clock className="w-2.5 h-2.5 inline mr-1" />}
                      {inq.status || 'Pending'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
