import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import BrandLogo from '../components/common/BrandLogo';
import {
  LayoutDashboard,
  Layout,
  Layers,
  Image as ImageIcon,
  Sparkles,
  Phone,
  Mail,
  Users,
  Globe,
  BookOpen,
  Radio,
  FileText,
  Sliders,
  Plus,
  Trash2,
  RotateCcw,
  Save,
  ExternalLink,
  CheckCircle2,
  LogOut,
  Lock,
  Database,
  Search,
  ChevronDown,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ArrowLeft,
  Menu,
  X
} from 'lucide-react';
import { useData } from '../context/DataContext';
import AdminDashboardPanel from '../components/admin/AdminDashboardPanel';
import HeroManagerPanel from '../components/admin/HeroManagerPanel';
import PageContentsPanel from '../components/admin/PageContentsPanel';
import MediaLibraryPanel from '../components/admin/MediaLibraryPanel';
import IconsManagerPanel from '../components/admin/IconsManagerPanel';
import ContactSocialPanel from '../components/admin/ContactSocialPanel';
import EnquiriesInboxPanel from '../components/admin/EnquiriesInboxPanel';
import PageStudioEditor from '../components/admin/PageStudioEditor';
import { HQX_PAGE_STUDIOS } from '../data/pageSchemas';

export default function AdminCMS() {
  const {
    faculty, addFaculty, updateFaculty, deleteFaculty,
    courses, addCourse, updateCourse, deleteCourse,
    books, addBook, updateBook, deleteBook,
    podcasts, addPodcast, updatePodcast, deletePodcast,
    engagements, addEngagement, updateEngagement, deleteEngagement,
    inquiries,
    pageContents,
    pageIcons,
    cmsRichText, updateCmsRichText,
    adminUser, apiConnected, loginAdmin, logoutAdmin,
    resetToDefaults
  } = useData();

  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTabState] = useState(() => searchParams.get('tab') || localStorage.getItem('hqx_admin_tab') || 'dashboard');
  const [studioPageSlug, setStudioPageSlugState] = useState(() => searchParams.get('page') || localStorage.getItem('hqx_admin_page') || 'home');

  const setActiveTab = (tab) => {
    setActiveTabState(tab);
    localStorage.setItem('hqx_admin_tab', tab);
    const next = new URLSearchParams(searchParams);
    next.set('tab', tab);
    if (tab !== 'page-studio') next.delete('page');
    setSearchParams(next, { replace: true });
  };

  const setStudioPageSlug = (slug) => {
    setStudioPageSlugState(slug);
    localStorage.setItem('hqx_admin_page', slug);
    const next = new URLSearchParams(searchParams);
    next.set('tab', 'page-studio');
    next.set('page', slug);
    setSearchParams(next, { replace: true });
  };
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openGroups, setOpenGroups] = useState({ overview: true, pages: true, content: true, tools: true });
  const [globalSearch, setGlobalSearch] = useState('');
  const searchInputRef = useRef(null);

  // Auth state
  const [loginEmail, setLoginEmail] = useState('admin@hqxglobal.com');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  // Collection modals
  const [showFacultyModal, setShowFacultyModal] = useState(false);
  const [newFaculty, setNewFaculty] = useState({
    name: '',
    category: 'Personal Leadership',
    title: '',
    bio: '',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    active: true
  });

  const [showEngagementModal, setShowEngagementModal] = useState(false);
  const [newEngagement, setNewEngagement] = useState({
    client: '',
    location: '',
    scope: 'Domestic',
    category: 'Leadership Deep Dive',
    date: '2026',
    attendees: '100+ Executives',
    impact: 'Increased team engagement and well-being score'
  });

  const [showCourseModal, setShowCourseModal] = useState(false);
  const [newCourse, setNewCourse] = useState({
    title: '',
    duration: '100 Days',
    price: '₹4,999',
    description: '',
    icon: 'sparkles',
    modules: 12,
    enrolledCount: 0,
    active: true
  });

  const [showPodcastModal, setShowPodcastModal] = useState(false);
  const [newPodcast, setNewPodcast] = useState({
    title: '',
    guest: '',
    publication: 'HQX Podcast',
    date: 'November 2026',
    format: 'Video & Audio',
    youtubeId: 'dQw4w9WgXcQ',
    duration: '45 mins',
    summary: ''
  });

  const [showBookModal, setShowBookModal] = useState(false);
  const [newBook, setNewBook] = useState({
    year: '2026',
    title: '',
    subtitle: '',
    description: '',
    purchaseUrl: 'https://amazon.com',
    quote: '',
    endorser: ''
  });

  const [editorText, setEditorText] = useState(cmsRichText);
  const [editorSaved, setEditorSaved] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSaveRichText = (e) => {
    e.preventDefault();
    updateCmsRichText(editorText);
    setEditorSaved(true);
    setTimeout(() => setEditorSaved(false), 3000);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoggingIn(true);
    try {
      await loginAdmin(loginEmail, loginPassword);
    } catch (err) {
      setLoginError(err.message || 'Invalid credentials');
    } finally {
      setLoggingIn(false);
    }
  };

  // Require login when Hostinger MySQL API is connected
  if (apiConnected && !adminUser) {
    return (
      <div className="min-h-screen bg-[#111214] text-white flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-[#18191D] border border-white/[0.08] rounded-2xl p-8 shadow-2xl space-y-6">
          <div className="flex items-center gap-3">
            <BrandLogo iconOnly={true} className="w-10 h-10 rounded-xl overflow-hidden shrink-0" />
            <div>
              <h1 className="text-lg font-semibold tracking-tight">HQX Admin CMS</h1>
              <p className="text-[11px] font-mono text-white/50">Hostinger MySQL • Headless Workspace</p>
            </div>
          </div>

          {loginError && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-300 text-xs p-3 rounded-lg">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4 text-xs">
            <div>
              <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Admin Email</label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full bg-[#111214] border border-white/10 rounded-lg px-3.5 py-2.5 text-white outline-none focus:border-white/30"
              />
            </div>
            <div>
              <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Password</label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full bg-[#111214] border border-white/10 rounded-lg px-3.5 py-2.5 text-white outline-none focus:border-white/30"
              />
            </div>
            <button
              type="submit"
              disabled={loggingIn}
              className="w-full bg-white text-[#111214] font-semibold py-2.5 rounded-lg hover:bg-white/90 transition-colors flex items-center justify-center gap-2"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{loggingIn ? 'Signing In...' : 'Sign In to Admin'}</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  const pendingInquiries = inquiries.filter((i) => !i.status || i.status === 'Pending').length;

  const NAV_GROUPS = [
    {
      key: 'overview',
      label: 'Overview',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'page-studio', label: 'Page Studio (All 15)', icon: Layers },
        { id: 'heroes', label: 'Hero Sections', icon: Layout },
        { id: 'contents', label: 'All Sections Grid', count: pageContents.length, icon: Layers },
        { id: 'icons', label: 'Page Icons', count: pageIcons.length, icon: Sparkles }
      ]
    },
    {
      key: 'pages',
      label: 'Pages Studio',
      items: HQX_PAGE_STUDIOS.map((p) => ({
        id: `studio:${p.slug}`,
        label: p.label,
        count: p.sections.length + 1,
        icon: FileText
      }))
    },
    {
      key: 'content',
      label: 'Content & Media',
      items: [
        { id: 'media', label: 'Media & Images', icon: ImageIcon },
        { id: 'team', label: 'Team Directory', count: faculty.length, icon: Users },
        { id: 'engagements', label: 'Engagements', count: engagements.length, icon: Globe },
        { id: 'courses', label: 'Micro Courses', count: courses.length, icon: BookOpen },
        { id: 'podcasts', label: 'Podcasts & Press', count: podcasts.length, icon: Radio },
        { id: 'books', label: 'Books Library', count: books.length, icon: FileText }
      ]
    },
    {
      key: 'tools',
      label: 'Tools & Settings',
      items: [
        { id: 'inquiries', label: 'Enquiries Inbox', badge: pendingInquiries > 0 ? pendingInquiries : null, badgeRed: true, icon: Mail },
        { id: 'settings', label: 'Contact & Socials', icon: Phone },
        { id: 'editor', label: 'Styling Studio', icon: Sliders }
      ]
    }
  ];

  const allNavItems = NAV_GROUPS.flatMap((g) => g.items);
  const currentNav = allNavItems.find((i) => i.id === activeTab) || allNavItems[0];

  const handleSelectTab = (id) => {
    if (id.startsWith('studio:')) {
      setStudioPageSlug(id.replace('studio:', ''));
      setActiveTab('page-studio');
    } else {
      setActiveTab(id);
    }
    setMobileMenuOpen(false);
  };

  const quickSearchMatches = globalSearch.trim()
    ? allNavItems.filter((i) => i.label.toLowerCase().includes(globalSearch.toLowerCase()))
    : [];

  return (
    <div className="min-h-screen bg-[#111214] text-white flex font-body">
      {/* Mobile Sidebar Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* LEFT SIDEBAR (SaaS Workspace Navigation) */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen bg-[#16171A] border-r border-white/[0.07] flex flex-col justify-between transition-all duration-200 shrink-0 ${
          sidebarCollapsed ? 'w-[70px]' : 'w-64'
        } ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        <div className="flex flex-col min-h-0 flex-1">
          {/* Workspace Brand Header */}
          <div className="h-14 px-3.5 border-b border-white/[0.07] flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <BrandLogo iconOnly={true} className="w-8 h-8 rounded-lg overflow-hidden shrink-0" />
              {!sidebarCollapsed && (
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-white truncate">HQX Global</div>
                  <div className="text-[10px] font-mono text-white/45 truncate">hqxglobal.com</div>
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => setSidebarCollapsed((v) => !v)}
              className="hidden lg:flex p-1.5 rounded-lg text-white/45 hover:text-white hover:bg-white/[0.06] transition-colors"
              title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {sidebarCollapsed ? <ChevronsRight className="w-4 h-4" /> : <ChevronsLeft className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-white/60 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Grouped Navigation */}
          <div className="flex-1 overflow-y-auto px-2.5 py-4 space-y-5 no-scrollbar">
            {NAV_GROUPS.map((group) => {
              const isOpen = openGroups[group.key];
              return (
                <div key={group.key} className="space-y-1">
                  {!sidebarCollapsed && (
                    <button
                      type="button"
                      onClick={() => setOpenGroups((prev) => ({ ...prev, [group.key]: !prev[group.key] }))}
                      className="w-full px-2.5 py-1 flex items-center justify-between text-[11px] font-medium text-white/40 hover:text-white/70 transition-colors"
                    >
                      <span>{group.label}</span>
                      {isOpen ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                    </button>
                  )}

                  {(sidebarCollapsed || isOpen) && (
                    <div className="space-y-0.5">
                      {group.items.map((item) => {
                        const Icon = item.icon;
                        const active = item.id.startsWith('studio:')
                          ? activeTab === 'page-studio' && studioPageSlug === item.id.replace('studio:', '')
                          : activeTab === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => handleSelectTab(item.id)}
                            title={sidebarCollapsed ? item.label : undefined}
                            className={`w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-lg text-xs transition-colors ${
                              active
                                ? 'bg-white/[0.1] text-white font-medium'
                                : 'text-white/60 hover:bg-white/[0.04] hover:text-white'
                            }`}
                          >
                            <span className="flex items-center gap-2.5 min-w-0">
                              <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-white' : 'text-white/45'}`} />
                              {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                            </span>
                            {!sidebarCollapsed && item.badge ? (
                              <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded font-bold ${
                                item.badgeRed ? 'bg-red-500 text-white' : 'bg-white/10 text-white/80'
                              }`}>
                                {item.badge}
                              </span>
                            ) : !sidebarCollapsed && item.count !== undefined ? (
                              <span className="text-[11px] font-mono text-white/35">{item.count}</span>
                            ) : null}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Utility Links */}
            <div className="pt-3 border-t border-white/[0.07] space-y-0.5">
              <a
                href="/"
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-lg text-xs text-white/55 hover:bg-white/[0.04] hover:text-white transition-colors"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <ExternalLink className="w-4 h-4 shrink-0 text-white/40" />
                  {!sidebarCollapsed && <span>View Live Site</span>}
                </span>
              </a>
              <button
                type="button"
                onClick={() => {
                  if (window.confirm('Reset all local CMS data back to default demo state?')) {
                    resetToDefaults();
                  }
                }}
                className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs text-white/55 hover:bg-white/[0.04] hover:text-white transition-colors"
              >
                <RotateCcw className="w-4 h-4 shrink-0 text-white/40" />
                {!sidebarCollapsed && <span>Reset Defaults</span>}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Admin Profile */}
        <div className="p-3 border-t border-white/[0.07] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-[#111214] font-bold text-xs flex items-center justify-center shrink-0">
              {(adminUser?.name || 'HQ')[0]}
            </div>
            {!sidebarCollapsed && (
              <div className="min-w-0">
                <div className="text-xs font-medium text-white truncate">{adminUser?.name || 'HQX Super Admin'}</div>
                <div className="text-[10px] font-mono text-white/45 truncate">{adminUser?.email || 'admin@hqxglobal.com'}</div>
              </div>
            )}
          </div>
          {!sidebarCollapsed && adminUser && (
            <button
              type="button"
              onClick={logoutAdmin}
              title="Logout"
              className="p-1.5 rounded-lg text-white/45 hover:text-white hover:bg-white/[0.08]"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </aside>

      {/* MAIN WORKSPACE AREA */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* TOP UTILITY BAR */}
        <header className="sticky top-0 z-30 h-14 bg-[#111214]/95 backdrop-blur-md border-b border-white/[0.07] px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/[0.06]"
            >
              <Menu className="w-4 h-4" />
            </button>

            {activeTab !== 'dashboard' && (
              <button
                type="button"
                onClick={() => setActiveTab('dashboard')}
                className="p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/[0.06] transition-colors"
                title="Back to Dashboard"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}

            <div className="flex items-center gap-2 text-xs text-white/45 truncate">
              <span className="hidden sm:inline">HQX CMS</span>
              <span className="hidden sm:inline">&gt;</span>
              <span className="text-white font-medium truncate">{currentNav?.label}</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Global Search (⌘F) */}
            <div className="relative hidden md:block w-56 lg:w-64">
              <Search className="w-3.5 h-3.5 text-white/35 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                ref={searchInputRef}
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Search modules..."
                className="w-full bg-[#18191D] border border-white/[0.08] rounded-lg pl-8 pr-10 py-1.5 text-xs text-white placeholder:text-white/35 outline-none focus:border-white/25"
              />
              <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] font-mono text-white/30">⌘F</span>

              {quickSearchMatches.length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-1.5 bg-[#18191D] border border-white/15 rounded-xl shadow-2xl p-1.5 z-50">
                  {quickSearchMatches.map((m) => {
                    const Icon = m.icon;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => {
                          handleSelectTab(m.id);
                          setGlobalSearch('');
                        }}
                        className="w-full text-left flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-white/80 hover:bg-white/[0.08] hover:text-white"
                      >
                        <Icon className="w-3.5 h-3.5 text-white/50" />
                        <span>{m.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <span className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-mono border ${
              apiConnected
                ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'
                : 'bg-amber-500/10 text-amber-300 border-amber-500/25'
            }`}>
              <Database className="w-3 h-3" />
              <span>{apiConnected ? 'MySQL Live' : 'Local Mode'}</span>
            </span>

            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="bg-white text-[#111214] text-xs font-semibold px-3.5 py-1.5 rounded-lg hover:bg-white/90 transition-colors flex items-center gap-1.5"
            >
              <span>Live Site</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </header>

        {/* DB Setup Notice when offline */}
        {!apiConnected && (
          <div className="bg-amber-500/10 border-b border-amber-500/20 px-4 sm:px-6 py-2 text-[11px] text-amber-200">
            <strong>Hostinger DB Not Connected Yet:</strong> Import <code className="bg-white/10 px-1 rounded">public/api/schema.sql</code> in phpMyAdmin and copy <code className="bg-white/10 px-1 rounded">public/api/config.example.php</code> to <code className="bg-white/10 px-1 rounded">config.php</code> on your Hostinger server.
          </div>
        )}

        {/* MAIN CANVAS */}
        <div className="flex-1 p-5 sm:p-8 max-w-7xl w-full mx-auto">
          {activeTab === 'dashboard' && <AdminDashboardPanel onNavigate={handleSelectTab} />}
          {activeTab === 'page-studio' && (
            <PageStudioEditor
              initialSlug={studioPageSlug}
              onBack={() => setActiveTab('dashboard')}
            />
          )}
          {activeTab === 'heroes' && <HeroManagerPanel />}
          {activeTab === 'contents' && <PageContentsPanel />}
          {activeTab === 'media' && <MediaLibraryPanel />}
          {activeTab === 'icons' && <IconsManagerPanel />}
          {activeTab === 'settings' && <ContactSocialPanel />}
          {activeTab === 'inquiries' && <EnquiriesInboxPanel />}

          {/* TEAM DIRECTORY */}
          {activeTab === 'team' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">Faculty &amp; Team Directory</h2>
                  <p className="text-xs text-white/50 mt-1">Manage mentors, expertise categories, bios, and active status.</p>
                </div>
                <button
                  onClick={() => setShowFacultyModal(true)}
                  className="bg-white text-[#111214] text-xs font-semibold px-4 py-2 rounded-lg hover:bg-white/90 transition-colors flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Faculty Member</span>
                </button>
              </div>

              <div className="bg-[#18191D] border border-white/[0.08] rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#111214]/60 border-b border-white/[0.07] text-[10px] font-mono uppercase text-white/45">
                      <tr>
                        <th className="p-4">Faculty Member</th>
                        <th className="p-4">Category</th>
                        <th className="p-4">Title / Role</th>
                        <th className="p-4">Status</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06]">
                      {faculty.map((member) => (
                        <tr key={member.id} className="hover:bg-white/[0.02]">
                          <td className="p-4 flex items-center gap-3">
                            <img src={member.image} alt={member.name} className="w-10 h-10 rounded-lg object-cover border border-white/10" />
                            <div>
                              <div className="font-medium text-sm text-white">{member.name}</div>
                              <div className="text-[11px] text-white/45 line-clamp-1">{member.bio}</div>
                            </div>
                          </td>
                          <td className="p-4">
                            <span className="bg-white/[0.06] border border-white/10 px-2.5 py-1 rounded text-[10px] font-mono text-white/80">
                              {member.category}
                            </span>
                          </td>
                          <td className="p-4 text-white/70">{member.title}</td>
                          <td className="p-4">
                            <button
                              onClick={() => updateFaculty(member.id, { active: !member.active })}
                              className={`px-2.5 py-1 rounded-full text-[10px] font-mono uppercase font-semibold border ${
                                member.active
                                  ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'
                                  : 'bg-red-500/10 text-red-300 border-red-500/25'
                              }`}
                            >
                              {member.active ? 'Active' : 'Hidden'}
                            </button>
                          </td>
                          <td className="p-4 text-right">
                            <button
                              onClick={() => {
                                if (window.confirm(`Delete ${member.name} from faculty?`)) deleteFaculty(member.id);
                              }}
                              className="p-1.5 text-red-400 hover:bg-red-500/10 rounded-lg"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {showFacultyModal && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                  <div className="bg-[#18191D] border border-white/15 text-white max-w-lg w-full p-6 rounded-2xl shadow-2xl">
                    <h3 className="text-lg font-semibold mb-4">Add Faculty Member</h3>
                    <form onSubmit={(e) => {
                      e.preventDefault();
                      addFaculty(newFaculty);
                      setShowFacultyModal(false);
                      setNewFaculty({ name: '', category: 'Personal Leadership', title: '', bio: '', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80', active: true });
                    }} className="space-y-3 text-xs">
                      <div>
                        <label className="block font-mono text-[10px] uppercase text-white/50 mb-1">Full Name *</label>
                        <input type="text" required value={newFaculty.name} onChange={(e) => setNewFaculty({ ...newFaculty, name: e.target.value })} className="w-full bg-[#111214] border border-white/10 p-2.5 rounded-lg text-white outline-none" />
                      </div>
                      <div>
                        <label className="block font-mono text-[10px] uppercase text-white/50 mb-1">Expertise Category *</label>
                        <select value={newFaculty.category} onChange={(e) => setNewFaculty({ ...newFaculty, category: e.target.value })} className="w-full bg-[#111214] border border-white/10 p-2.5 rounded-lg text-white">
                          <option value="Personal Leadership">Personal Leadership</option>
                          <option value="Self Awareness">Self Awareness</option>
                          <option value="Mental Resilience">Mental Resilience</option>
                          <option value="Mindfulness">Mindfulness</option>
                          <option value="Wellness & Lifestyle">Wellness &amp; Lifestyle</option>
                          <option value="Personal Finance">Personal Finance</option>
                        </select>
                      </div>
                      <div>
                        <label className="block font-mono text-[10px] uppercase text-white/50 mb-1">Title / Credentials *</label>
                        <input type="text" required value={newFaculty.title} onChange={(e) => setNewFaculty({ ...newFaculty, title: e.target.value })} className="w-full bg-[#111214] border border-white/10 p-2.5 rounded-lg text-white" />
                      </div>
                      <div>
                        <label className="block font-mono text-[10px] uppercase text-white/50 mb-1">Biography *</label>
                        <textarea required rows={3} value={newFaculty.bio} onChange={(e) => setNewFaculty({ ...newFaculty, bio: e.target.value })} className="w-full bg-[#111214] border border-white/10 p-2.5 rounded-lg text-white" />
                      </div>
                      <div>
                        <label className="block font-mono text-[10px] uppercase text-white/50 mb-1">Portrait Image URL</label>
                        <input type="text" value={newFaculty.image} onChange={(e) => setNewFaculty({ ...newFaculty, image: e.target.value })} className="w-full bg-[#111214] border border-white/10 p-2.5 rounded-lg text-white font-mono" />
                      </div>
                      <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                        <button type="button" onClick={() => setShowFacultyModal(false)} className="px-4 py-2 border border-white/15 rounded-lg text-white/70">Cancel</button>
                        <button type="submit" className="px-5 py-2 bg-white text-[#111214] font-semibold rounded-lg">Save Faculty</button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ENGAGEMENTS */}
          {activeTab === 'engagements' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">Corporate Engagements</h2>
                  <p className="text-xs text-white/50 mt-1">Manage domestic &amp; international intervention records.</p>
                </div>
                <button onClick={() => setShowEngagementModal(true)} className="bg-white text-[#111214] text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5">
                  <Plus className="w-4 h-4" /><span>Add Engagement</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {engagements.map((eng) => (
                  <div key={eng.id} className="bg-[#18191D] border border-white/[0.08] rounded-xl p-5 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] font-mono bg-white/[0.07] text-white/80 px-2.5 py-0.5 rounded">{eng.scope} • {eng.date}</span>
                        <button onClick={() => { if (window.confirm(`Delete ${eng.client}?`)) deleteEngagement(eng.id); }} className="text-red-400 hover:bg-red-500/10 p-1 rounded">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <h3 className="font-semibold text-base text-white mb-1">{eng.client}</h3>
                      <p className="text-xs text-white/50 mb-2">{eng.location} • {eng.category}</p>
                      <p className="text-xs text-white/70">{eng.impact}</p>
                    </div>
                    <div className="pt-3 border-t border-white/[0.07] text-[10px] font-mono text-white/45 flex justify-between">
                      <span>Attendees: {eng.attendees}</span>
                      <span className="text-emerald-400">Verified</span>
                    </div>
                  </div>
                ))}
              </div>

              {showEngagementModal && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                  <div className="bg-[#18191D] border border-white/15 text-white max-w-lg w-full p-6 rounded-2xl shadow-2xl">
                    <h3 className="text-lg font-semibold mb-4">Add Corporate Engagement</h3>
                    <form onSubmit={(e) => {
                      e.preventDefault();
                      addEngagement(newEngagement);
                      setShowEngagementModal(false);
                      setNewEngagement({ client: '', location: '', scope: 'Domestic', category: 'Leadership Deep Dive', date: '2026', attendees: '100+ Executives', impact: '' });
                    }} className="space-y-3 text-xs">
                      <input type="text" required placeholder="Client / Organization *" value={newEngagement.client} onChange={(e) => setNewEngagement({ ...newEngagement, client: e.target.value })} className="w-full bg-[#111214] border border-white/10 p-2.5 rounded-lg text-white" />
                      <div className="grid grid-cols-2 gap-3">
                        <input type="text" required placeholder="Location *" value={newEngagement.location} onChange={(e) => setNewEngagement({ ...newEngagement, location: e.target.value })} className="w-full bg-[#111214] border border-white/10 p-2.5 rounded-lg text-white" />
                        <select value={newEngagement.scope} onChange={(e) => setNewEngagement({ ...newEngagement, scope: e.target.value })} className="w-full bg-[#111214] border border-white/10 p-2.5 rounded-lg text-white">
                          <option value="Domestic">Domestic (India)</option>
                          <option value="International">International</option>
                        </select>
                      </div>
                      <textarea rows={2} required placeholder="Measured Impact *" value={newEngagement.impact} onChange={(e) => setNewEngagement({ ...newEngagement, impact: e.target.value })} className="w-full bg-[#111214] border border-white/10 p-2.5 rounded-lg text-white" />
                      <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                        <button type="button" onClick={() => setShowEngagementModal(false)} className="px-4 py-2 border border-white/15 rounded-lg text-white/70">Cancel</button>
                        <button type="submit" className="px-5 py-2 bg-white text-[#111214] font-semibold rounded-lg">Save Engagement</button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* MICRO COURSES */}
          {activeTab === 'courses' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">100-Day Micro Courses</h2>
                  <p className="text-xs text-white/50 mt-1">Manage catalog items, pricing, module counts, and active state.</p>
                </div>
                <button onClick={() => setShowCourseModal(true)} className="bg-white text-[#111214] text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5">
                  <Plus className="w-4 h-4" /><span>Add Micro Course</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {courses.map((course) => (
                  <div key={course.id} className="bg-[#18191D] border border-white/[0.08] rounded-xl p-5 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-[10px] font-mono bg-white/[0.07] text-white/80 px-2.5 py-0.5 rounded">{course.duration}</span>
                        <span className="font-semibold text-sm text-amber-400">{course.price}</span>
                      </div>
                      <h3 className="font-semibold text-base text-white mb-1">{course.title}</h3>
                      <p className="text-xs text-white/60 line-clamp-3">{course.description}</p>
                    </div>
                    <div className="pt-3 border-t border-white/[0.07] flex justify-between items-center text-[10px] font-mono">
                      <span className="text-white/45">{course.modules} Modules</span>
                      <div className="flex gap-2">
                        <button onClick={() => updateCourse(course.id, { active: !course.active })} className={`px-2 py-0.5 rounded font-bold ${course.active ? 'bg-emerald-500/15 text-emerald-300' : 'bg-red-500/15 text-red-300'}`}>
                          {course.active ? 'LIVE' : 'HIDDEN'}
                        </button>
                        <button onClick={() => { if (window.confirm(`Delete ${course.title}?`)) deleteCourse(course.id); }} className="text-red-400">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {showCourseModal && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                  <div className="bg-[#18191D] border border-white/15 text-white max-w-lg w-full p-6 rounded-2xl shadow-2xl">
                    <h3 className="text-lg font-semibold mb-4">Add Micro Course</h3>
                    <form onSubmit={(e) => {
                      e.preventDefault();
                      addCourse(newCourse);
                      setShowCourseModal(false);
                      setNewCourse({ title: '', duration: '100 Days', price: '₹4,999', description: '', icon: 'sparkles', modules: 12, enrolledCount: 0, active: true });
                    }} className="space-y-3 text-xs">
                      <input type="text" required placeholder="Course Title *" value={newCourse.title} onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })} className="w-full bg-[#111214] border border-white/10 p-2.5 rounded-lg text-white" />
                      <div className="grid grid-cols-2 gap-3">
                        <input type="text" required placeholder="Duration" value={newCourse.duration} onChange={(e) => setNewCourse({ ...newCourse, duration: e.target.value })} className="w-full bg-[#111214] border border-white/10 p-2.5 rounded-lg text-white" />
                        <input type="text" required placeholder="Price" value={newCourse.price} onChange={(e) => setNewCourse({ ...newCourse, price: e.target.value })} className="w-full bg-[#111214] border border-white/10 p-2.5 rounded-lg text-white" />
                      </div>
                      <textarea rows={3} required placeholder="Description *" value={newCourse.description} onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })} className="w-full bg-[#111214] border border-white/10 p-2.5 rounded-lg text-white" />
                      <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                        <button type="button" onClick={() => setShowCourseModal(false)} className="px-4 py-2 border border-white/15 rounded-lg text-white/70">Cancel</button>
                        <button type="submit" className="px-5 py-2 bg-white text-[#111214] font-semibold rounded-lg">Create Course</button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* PODCASTS */}
          {activeTab === 'podcasts' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">Podcast &amp; Press Manager</h2>
                  <p className="text-xs text-white/50 mt-1">Manage YouTube embeds, guest interviews, and media features.</p>
                </div>
                <button onClick={() => setShowPodcastModal(true)} className="bg-white text-[#111214] text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5">
                  <Plus className="w-4 h-4" /><span>Add Episode / Press</span>
                </button>
              </div>

              <div className="space-y-3">
                {podcasts.map((pod) => (
                  <div key={pod.id} className="bg-[#18191D] border border-white/[0.08] rounded-xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-11 h-11 rounded-lg bg-[#111214] border border-white/10 text-amber-400 flex items-center justify-center shrink-0">
                        <Radio className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-white/45 uppercase">{pod.publication} • {pod.date}</span>
                        <h4 className="font-medium text-sm text-white">{pod.title}</h4>
                        <p className="text-xs text-white/50">{pod.guest}</p>
                      </div>
                    </div>
                    <button onClick={() => { if (window.confirm(`Delete "${pod.title}"?`)) deletePodcast(pod.id); }} className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {showPodcastModal && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                  <div className="bg-[#18191D] border border-white/15 text-white max-w-lg w-full p-6 rounded-2xl shadow-2xl">
                    <h3 className="text-lg font-semibold mb-4">Add Podcast / Press</h3>
                    <form onSubmit={(e) => {
                      e.preventDefault();
                      addPodcast(newPodcast);
                      setShowPodcastModal(false);
                      setNewPodcast({ title: '', guest: '', publication: 'HQX Podcast', date: 'November 2026', format: 'Video & Audio', youtubeId: 'dQw4w9WgXcQ', duration: '45 mins', summary: '' });
                    }} className="space-y-3 text-xs">
                      <input type="text" required placeholder="Episode Title *" value={newPodcast.title} onChange={(e) => setNewPodcast({ ...newPodcast, title: e.target.value })} className="w-full bg-[#111214] border border-white/10 p-2.5 rounded-lg text-white" />
                      <input type="text" required placeholder="Guest / Publication *" value={newPodcast.guest} onChange={(e) => setNewPodcast({ ...newPodcast, guest: e.target.value })} className="w-full bg-[#111214] border border-white/10 p-2.5 rounded-lg text-white" />
                      <textarea rows={2} required placeholder="Summary *" value={newPodcast.summary} onChange={(e) => setNewPodcast({ ...newPodcast, summary: e.target.value })} className="w-full bg-[#111214] border border-white/10 p-2.5 rounded-lg text-white" />
                      <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                        <button type="button" onClick={() => setShowPodcastModal(false)} className="px-4 py-2 border border-white/15 rounded-lg text-white/70">Cancel</button>
                        <button type="submit" className="px-5 py-2 bg-white text-[#111214] font-semibold rounded-lg">Publish Episode</button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* BOOKS */}
          {activeTab === 'books' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">Literature Library</h2>
                  <p className="text-xs text-white/50 mt-1">Manage published books, purchase links, and endorsements.</p>
                </div>
                <button onClick={() => setShowBookModal(true)} className="bg-white text-[#111214] text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5">
                  <Plus className="w-4 h-4" /><span>Add Book</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {books.map((b) => (
                  <div key={b.id} className="bg-[#18191D] border border-white/[0.08] rounded-xl p-5 flex justify-between items-start gap-4">
                    <div>
                      <span className="text-[10px] font-mono bg-white/[0.07] text-amber-400 px-2.5 py-0.5 rounded font-bold">{b.year}</span>
                      <h4 className="font-semibold text-base text-white mt-2">{b.title}</h4>
                      <p className="text-xs text-white/50 mb-2">{b.subtitle}</p>
                      <p className="text-xs text-white/70">{b.description}</p>
                    </div>
                    <button onClick={() => { if (window.confirm(`Delete "${b.title}"?`)) deleteBook(b.id); }} className="p-1.5 text-red-400 hover:bg-red-500/10 rounded-lg">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {showBookModal && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                  <div className="bg-[#18191D] border border-white/15 text-white max-w-lg w-full p-6 rounded-2xl shadow-2xl">
                    <h3 className="text-lg font-semibold mb-4">Add Book</h3>
                    <form onSubmit={(e) => {
                      e.preventDefault();
                      addBook(newBook);
                      setShowBookModal(false);
                      setNewBook({ year: '2026', title: '', subtitle: '', description: '', purchaseUrl: 'https://amazon.com', quote: '', endorser: '' });
                    }} className="space-y-3 text-xs">
                      <div className="grid grid-cols-3 gap-3">
                        <input type="text" required placeholder="Year" value={newBook.year} onChange={(e) => setNewBook({ ...newBook, year: e.target.value })} className="w-full bg-[#111214] border border-white/10 p-2.5 rounded-lg text-white" />
                        <input type="text" required placeholder="Title *" value={newBook.title} onChange={(e) => setNewBook({ ...newBook, title: e.target.value })} className="col-span-2 w-full bg-[#111214] border border-white/10 p-2.5 rounded-lg text-white" />
                      </div>
                      <input type="text" required placeholder="Subtitle *" value={newBook.subtitle} onChange={(e) => setNewBook({ ...newBook, subtitle: e.target.value })} className="w-full bg-[#111214] border border-white/10 p-2.5 rounded-lg text-white" />
                      <textarea rows={3} required placeholder="Description *" value={newBook.description} onChange={(e) => setNewBook({ ...newBook, description: e.target.value })} className="w-full bg-[#111214] border border-white/10 p-2.5 rounded-lg text-white" />
                      <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                        <button type="button" onClick={() => setShowBookModal(false)} className="px-4 py-2 border border-white/15 rounded-lg text-white/70">Cancel</button>
                        <button type="submit" className="px-5 py-2 bg-white text-[#111214] font-semibold rounded-lg">Save Book</button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STYLING STUDIO */}
          {activeTab === 'editor' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">Styling &amp; Copy Studio</h2>
                  <p className="text-xs text-white/50 mt-1">Manage global typography scales and brand copy overrides.</p>
                </div>
                {editorSaved && (
                  <span className="bg-emerald-500/10 text-emerald-300 border border-emerald-500/25 px-3 py-1.5 rounded-full text-xs font-mono flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Saved
                  </span>
                )}
              </div>

              <div className="bg-[#18191D] border border-white/[0.08] rounded-xl p-6">
                <form onSubmit={handleSaveRichText} className="space-y-4 text-xs">
                  <div className="flex flex-wrap items-center gap-4 p-3 bg-[#111214] border border-white/[0.06] rounded-lg">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] uppercase text-white/45">Body Font Size:</span>
                      <select
                        value={editorText.fontSize}
                        onChange={(e) => setEditorText({ ...editorText, fontSize: e.target.value })}
                        className="bg-[#18191D] border border-white/10 p-1.5 rounded text-xs text-white"
                      >
                        <option value="text-sm">Compact (14px)</option>
                        <option value="text-base">Standard (16px)</option>
                        <option value="text-lg">Expansive (18px)</option>
                      </select>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] uppercase text-white/45">Primary Accent:</span>
                      <span className="inline-flex items-center gap-1.5 bg-[#18191D] border border-white/10 px-2.5 py-1 rounded font-mono text-[11px]">
                        <span className="w-3 h-3 rounded bg-hq-yellow inline-block" /> #FFCC00
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Hero Banner Tagline</label>
                    <input type="text" value={editorText.bannerTagline} onChange={(e) => setEditorText({ ...editorText, bannerTagline: e.target.value })} className="w-full bg-[#111214] border border-white/10 p-3 rounded-lg text-white text-sm outline-none" />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Hero Subtitle / Value Proposition</label>
                    <textarea rows={3} value={editorText.heroSubtext} onChange={(e) => setEditorText({ ...editorText, heroSubtext: e.target.value })} className="w-full bg-[#111214] border border-white/10 p-3 rounded-lg text-white text-sm outline-none" />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">"Feel Better Work Better" Philosophy Copy</label>
                    <textarea rows={3} value={editorText.quoteSubtext} onChange={(e) => setEditorText({ ...editorText, quoteSubtext: e.target.value })} className="w-full bg-[#111214] border border-white/10 p-3 rounded-lg text-white text-sm outline-none" />
                  </div>

                  <div className="pt-3 border-t border-white/[0.07] flex justify-end">
                    <button type="submit" className="bg-white text-[#111214] font-semibold text-xs px-6 py-2.5 rounded-lg hover:bg-white/90 transition-colors flex items-center gap-2">
                      <Save className="w-3.5 h-3.5" />
                      <span>Save Styling &amp; Copy</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
