import React, { useState, useEffect } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  Save,
  Upload,
  Image as ImageIcon,
  CheckCircle2,
  Eye,
  EyeOff,
  ExternalLink,
  Layers,
  Globe,
  Sparkles,
  Plus,
  Trash2,
  Search,
  X
} from 'lucide-react';
import { useData, INITIAL_PAGE_HEROES, INITIAL_PAGE_CONTENTS } from '../../context/DataContext';
import { HQX_PAGE_STUDIOS } from '../../data/pageSchemas';
import { BENEFIT_ICON_OPTIONS, renderBenefitIllustration } from '../../data/benefitIllustrations';
import { LUCIDE_ICON_LIBRARY, getLucideIcon } from '../../data/lucideIconLibrary';
import { HAPPYU_3D_VECTOR_OPTIONS, getHappyu3dIndex, SculptedArtwork } from '../happyu/BenefitsMobileCarousel';
import { MediaPickerModal } from './MediaLibraryPanel';

/**
 * Otis-style per-page Section Studio Editor:
 * - Page selector or direct page editing
 * - Sections | SEO tabs
 * - Collapsible accordion per section with live Visibility toggle, inline text/image/CTA fields,
 *   direct file upload to Hostinger /uploads/, and Media Library picker.
 */
export default function PageStudioEditor({ initialSlug = 'home', onBack }) {
  const {
    pageHeroes,
    pageContents,
    savePageHero,
    savePageContent,
    uploadMedia,
    apiConnected,
    podcasts,
    addPodcast,
    updatePodcast,
    deletePodcast,
    books,
    addBook,
    updateBook,
    deleteBook,
    faculty,
    addFaculty,
    updateFaculty,
    deleteFaculty
  } = useData();

  const extractYouTubeId = (val) => {
    const trimmed = String(val || '').trim();
    if (!trimmed) return '';
    const match = trimmed.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
    return match ? match[1] : trimmed;
  };

  const [selectedSlug, setSelectedSlug] = useState(initialSlug);
  const [studioTab, setStudioTab] = useState('sections'); // 'sections' | 'seo'
  const [collapsed, setCollapsed] = useState({ hero: false });
  const [heroForm, setHeroForm] = useState({});
  const [heroStats, setHeroStats] = useState([
    { value: '25+', label: 'Years Boardroom Leadership' },
    { value: '4x', label: 'TEDx Keynote Stages' },
    { value: '09', label: 'Global Nations Impacted' },
    { value: '16', label: 'Indian States Traversed' }
  ]);
  const [sectionForms, setSectionForms] = useState({});
  const [seoForm, setSeoForm] = useState({ meta_title: '', meta_description: '', og_image: '' });
  const [saving, setSaving] = useState(false);
  const [savedBanner, setSavedBanner] = useState('');
  const [uploadingKey, setUploadingKey] = useState('');
  const [pickerTarget, setPickerTarget] = useState(null); // { type: 'hero' } | { type: 'section', key }
  const [iconPickerTarget, setIconPickerTarget] = useState(null); // { mode: 'benefit' | 'lucide', key, itemIdx, currentKey }
  const [iconSearch, setIconSearch] = useState('');

  useEffect(() => {
    setSelectedSlug(initialSlug);
  }, [initialSlug]);

  const currentStudio = HQX_PAGE_STUDIOS.find((p) => p.slug === selectedSlug) || HQX_PAGE_STUDIOS[0];

  // Hydrate hero + all sections for selectedSlug (skip mid-save loop to prevent flicker)
  useEffect(() => {
    if (saving) return;
    const heroData = pageHeroes[selectedSlug] || INITIAL_PAGE_HEROES[selectedSlug] || {
      page_slug: selectedSlug,
      page_label: currentStudio.label,
      eyebrow: '',
      title: '',
      highlight: '',
      subtitle: '',
      cta_primary_label: '',
      cta_primary_link: '',
      cta_secondary_label: '',
      cta_secondary_link: '',
      media_url: '',
      media_type: 'image'
    };
    setHeroForm(heroData);

    const map = {};
    currentStudio.sections.forEach((secDef, idx) => {
      const existing =
        pageContents.find((c) => c.page_slug === selectedSlug && c.section_key === secDef.key) ||
        INITIAL_PAGE_CONTENTS.find((c) => c.page_slug === selectedSlug && c.section_key === secDef.key);

      map[secDef.key] = existing
        ? {
            ...existing,
            extra_json: {
              ...(existing.extra_json || {}),
              ...(secDef.hasItems && !existing.extra_json?.items ? { items: secDef.defaultItems || [] } : {})
            }
          }
        : {
            page_slug: selectedSlug,
            section_key: secDef.key,
            section_label: secDef.label,
            title: '',
            subtitle: '',
            body_text: '',
            image_url: '',
            cta_label: '',
            cta_link: '',
            extra_json: secDef.hasItems ? { items: secDef.defaultItems || [] } : null,
            sort_order: idx + 1,
            is_visible: true
          };
    });
    setSectionForms(map);

    const seoSec = pageContents.find((c) => c.page_slug === selectedSlug && c.section_key === '_seo');
    const seoExtra = seoSec?.extra_json || {};
    setSeoForm({
      meta_title: seoSec?.title || `${currentStudio.label} — HQX Global`,
      meta_description: seoSec?.body_text || currentStudio.description,
      og_image: seoSec?.image_url || '/images/og-preview.jpg',
      keywords: seoSec?.subtitle || 'Manny Anchan, HQX, Happiness Samurai, Corporate Well-Being, Eudaimonic Transformation',
      canonical_url: seoSec?.cta_label || '',
      robots: seoSec?.cta_link || 'index, follow',
      og_title: seoExtra.og_title || '',
      og_description: seoExtra.og_description || '',
      twitter_card: seoExtra.twitter_card || 'summary_large_image',
      twitter_handle: seoExtra.twitter_handle || '@MannyAnchan'
    });

    if (selectedSlug === 'founder') {
      const statsSec = pageContents.find((c) => c.page_slug === 'founder' && c.section_key === 'founder_hero_stats');
      setHeroStats(
        statsSec?.extra_json?.items?.length
          ? statsSec.extra_json.items
          : [
              { value: '25+', label: 'Years Boardroom Leadership' },
              { value: '4x', label: 'TEDx Keynote Stages' },
              { value: '09', label: 'Global Nations Impacted' },
              { value: '16', label: 'Indian States Traversed' }
            ]
      );
    }
  }, [selectedSlug, pageHeroes, pageContents]);

  const toggleCollapse = (key) => {
    setCollapsed((prev) => ({ ...prev, [key]: prev[key] === false ? true : false }));
  };

  const isCollapsed = (key) => collapsed[key] !== false;

  const updateSectionField = (sectionKey, field, value) => {
    setSectionForms((prev) => ({
      ...prev,
      [sectionKey]: {
        ...(prev[sectionKey] || { page_slug: selectedSlug, section_key: sectionKey }),
        [field]: value
      }
    }));
  };

  const updateSectionItem = (sectionKey, itemIdx, field, value) => {
    setSectionForms((prev) => {
      const sec = prev[sectionKey] || {};
      const items = [...(sec.extra_json?.items || [])];
      items[itemIdx] = { ...items[itemIdx], [field]: value };
      return {
        ...prev,
        [sectionKey]: {
          ...sec,
          extra_json: { ...(sec.extra_json || {}), items }
        }
      };
    });
  };

  const addSectionItem = (sectionKey) => {
    setSectionForms((prev) => {
      const sec = prev[sectionKey] || {};
      const items = [...(sec.extra_json?.items || []), { title: 'New Item', desc: 'Add description here.' }];
      return {
        ...prev,
        [sectionKey]: {
          ...sec,
          extra_json: { ...(sec.extra_json || {}), items }
        }
      };
    });
  };

  const removeSectionItem = (sectionKey, itemIdx) => {
    setSectionForms((prev) => {
      const sec = prev[sectionKey] || {};
      const items = (sec.extra_json?.items || []).filter((_, i) => i !== itemIdx);
      return {
        ...prev,
        [sectionKey]: {
          ...sec,
          extra_json: { ...(sec.extra_json || {}), items }
        }
      };
    });
  };

  const handleDirectUpload = async (e, target) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!apiConnected) {
      alert('Connect Hostinger MySQL + PHP API first to upload files.');
      return;
    }
    const key =
      target.type === 'hero'
        ? 'hero'
        : target.type === 'bookCover'
        ? `book-${target.bookId}`
        : target.type === 'facultyImage'
        ? `faculty-${target.memberId}`
        : target.type === 'sectionItem'
        ? `${target.key}-${target.itemIdx}`
        : target.key;
    setUploadingKey(key);
    try {
      const item = await uploadMedia(file, target.type === 'hero' ? 'hero' : 'general');
      if (item?.file_url) {
        if (target.type === 'hero') {
          setHeroForm((prev) => ({ ...prev, media_url: item.file_url }));
        } else if (target.type === 'bookCover') {
          updateBook(target.bookId, { cover: item.file_url });
        } else if (target.type === 'facultyImage') {
          updateFaculty(target.memberId, { image: item.file_url });
        } else if (target.type === 'seoOgImage') {
          setSeoForm((prev) => ({ ...prev, og_image: item.file_url }));
        } else if (target.type === 'sectionItem') {
          updateSectionItem(target.key, target.itemIdx, 'image', item.file_url);
        } else {
          updateSectionField(target.key, 'image_url', item.file_url);
        }
      }
    } catch (err) {
      alert(err.message || 'Upload failed');
    } finally {
      setUploadingKey('');
      e.target.value = '';
    }
  };

  const handleSavePage = async () => {
    setSaving(true);
    try {
      await savePageHero({ ...heroForm, page_slug: selectedSlug, page_label: currentStudio.label });
      for (const sec of Object.values(sectionForms)) {
        await savePageContent({ ...sec, page_slug: selectedSlug });
      }
      if (selectedSlug === 'founder') {
        await savePageContent({
          page_slug: 'founder',
          section_key: 'founder_hero_stats',
          section_label: 'Hero Docked Stats Strip',
          title: 'Docked Hero Stats',
          subtitle: '',
          body_text: '',
          image_url: '',
          cta_label: '',
          cta_link: '',
          extra_json: { items: heroStats },
          is_visible: true,
          sort_order: 0
        });
      }
      await savePageContent({
        page_slug: selectedSlug,
        section_key: '_seo',
        section_label: 'SEO & Social Metadata',
        title: seoForm.meta_title || '',
        subtitle: seoForm.keywords || '',
        body_text: seoForm.meta_description || '',
        image_url: seoForm.og_image || '/images/og-preview.jpg',
        cta_label: seoForm.canonical_url || '',
        cta_link: seoForm.robots || 'index, follow',
        extra_json: {
          og_title: seoForm.og_title || '',
          og_description: seoForm.og_description || '',
          twitter_card: seoForm.twitter_card || 'summary_large_image',
          twitter_handle: seoForm.twitter_handle || '@MannyAnchan'
        },
        is_visible: true,
        sort_order: 99
      });
      setSavedBanner(`Saved all sections for ${currentStudio.label}!`);
      setTimeout(() => setSavedBanner(''), 3500);
    } catch (err) {
      alert(err.message || 'Failed to save page changes');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Studio Top Bar (Save button moved to floating bottom-right) */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
        <div className="flex items-start gap-3">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="mt-0.5 p-2 rounded-lg bg-[#18191D] border border-white/10 text-white/70 hover:text-white hover:border-white/25 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
                {currentStudio.label} Studio
              </h2>
              <a
                href={currentStudio.route}
                target="_blank"
                rel="noreferrer"
                className="text-[11px] font-mono bg-white/[0.06] hover:bg-white/[0.12] text-white/75 px-2.5 py-0.5 rounded-full inline-flex items-center gap-1"
              >
                <span>{currentStudio.route}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <p className="text-xs text-white/50 mt-1">{currentStudio.description}</p>
          </div>
        </div>
      </div>

      {/* Sections / SEO Studio (Full Width — Page selection is in the main left sidebar) */}
      <div className="space-y-4 w-full">
          {/* Sub-Tabs */}
          <div className="flex items-center gap-2 bg-[#18191D] border border-white/[0.08] p-1 rounded-xl w-fit">
            <button
              type="button"
              onClick={() => setStudioTab('sections')}
              className={`px-4 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors ${
                studioTab === 'sections' ? 'bg-white text-[#111214]' : 'text-white/60 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Page Sections ({currentStudio.sections.length + 1})</span>
            </button>
            <button
              type="button"
              onClick={() => setStudioTab('seo')}
              className={`px-4 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors ${
                studioTab === 'seo' ? 'bg-white text-[#111214]' : 'text-white/60 hover:text-white'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>SEO &amp; Social Preview</span>
            </button>
          </div>

          {studioTab === 'sections' ? (
            <div className="space-y-3">
              {/* ACCORDION 0: HERO SECTION */}
              <div className="bg-[#18191D] border border-white/[0.08] rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleCollapse('hero')}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors"
                >
                  <div className="flex items-center gap-3 text-left">
                    <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                    <div>
                      <div className="text-sm font-semibold text-white">0. Hero Landing Section</div>
                      <div className="text-[11px] text-white/45">
                        {selectedSlug === 'founder'
                          ? `${heroForm.eyebrow || 'FOUNDER'} • Editorial Quote & 4 Docked Stats`
                          : selectedSlug === 'books'
                          ? `${heroForm.eyebrow || 'PUBLISHED BOOKS'} • Interactive Book Showcase (${(books || []).length} Books)`
                          : selectedSlug === 'team'
                          ? `Interactive Hero Marquee Slider • ${(faculty || []).length} Faculty & Team Members`
                          : `${heroForm.title || 'Main headline'} • ${heroForm.media_type || 'image'}`}
                      </div>
                    </div>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-white/50 transition-transform ${isCollapsed('hero') ? '' : 'rotate-180'}`} />
                </button>

                {!isCollapsed('hero') && (
                  <div className="px-5 pb-5 pt-2 border-t border-white/[0.07] space-y-4 text-xs">
                    {selectedSlug === 'founder' ? (
                      <>
                        <div>
                          <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">
                            Vertical Side Tagline (Left)
                          </label>
                          <input
                            type="text"
                            value={heroForm.eyebrow || ''}
                            onChange={(e) => setHeroForm({ ...heroForm, eyebrow: e.target.value })}
                            placeholder="FOUNDER"
                            className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30"
                          />
                        </div>

                        <div>
                          <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">
                            Hero Editorial Quote (Right)
                          </label>
                          <textarea
                            rows={3}
                            value={heroForm.subtitle || ''}
                            onChange={(e) => setHeroForm({ ...heroForm, subtitle: e.target.value })}
                            placeholder="“THIS IS HOW THE GOOD COMPANIES FIND THE GOOD COMPANY.”"
                            className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30"
                          />
                        </div>
                      </>
                    ) : selectedSlug === 'books' ? (
                      <>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div>
                            <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Eyebrow Tagline (Left)</label>
                            <input
                              type="text"
                              value={heroForm.eyebrow || ''}
                              onChange={(e) => setHeroForm({ ...heroForm, eyebrow: e.target.value })}
                              placeholder="PUBLISHED BOOKS"
                              className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30"
                            />
                          </div>
                          <div>
                            <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Read Book CTA Label</label>
                            <input
                              type="text"
                              value={heroForm.cta_primary_label || ''}
                              onChange={(e) => setHeroForm({ ...heroForm, cta_primary_label: e.target.value })}
                              placeholder="READ BOOK"
                              className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30"
                            />
                          </div>
                          <div>
                            <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Bottom Shelf Heading</label>
                            <input
                              type="text"
                              value={heroForm.highlight || ''}
                              onChange={(e) => setHeroForm({ ...heroForm, highlight: e.target.value })}
                              placeholder="MORE BOOKS BY MANNY ANCHAN"
                              className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30"
                            />
                          </div>
                        </div>

                        <div className="pt-3 border-t border-white/[0.07] space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[10px] uppercase text-white/55">
                              Hero Book Showcase &amp; Published Books ({(books || []).length})
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                addBook({
                                  title: 'New Book Title',
                                  subtitle: 'Book Subtitle',
                                  year: '2026',
                                  cover: '/images/books/happiness_habits.jpg',
                                  description: 'Book synopsis...',
                                  quote: 'Featured endorsement quote...',
                                  pdfUrl: ''
                                })
                              }
                              className="px-2.5 py-1 bg-white/[0.08] hover:bg-white/[0.15] text-white rounded-lg text-[11px] font-medium flex items-center gap-1"
                            >
                              <Plus className="w-3 h-3" />
                              <span>Add Book</span>
                            </button>
                          </div>

                          <div className="space-y-3">
                            {(books || []).map((bk, bIdx) => (
                              <div key={bk.id || bIdx} className="bg-[#111214] border border-white/[0.08] rounded-xl p-3.5 space-y-2.5">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="font-mono text-[10px] text-amber-400 font-bold">
                                    BOOK {String(bIdx + 1).padStart(2, '0')} • {bk.year || '—'}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      if (window.confirm(`Delete "${bk.title}"?`)) deleteBook(bk.id);
                                    }}
                                    className="p-1 text-red-400 hover:bg-red-500/10 rounded"
                                    title="Delete book"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                  <input
                                    type="text"
                                    value={bk.title || ''}
                                    onChange={(e) => updateBook(bk.id, { title: e.target.value })}
                                    placeholder="Book Title"
                                    className="sm:col-span-2 bg-[#18191D] border border-white/10 rounded-lg p-2 text-white font-medium outline-none focus:border-white/30"
                                  />
                                  <input
                                    type="text"
                                    value={bk.year || ''}
                                    onChange={(e) => updateBook(bk.id, { year: e.target.value })}
                                    placeholder="Year (e.g. 2025)"
                                    className="bg-[#18191D] border border-white/10 rounded-lg p-2 text-amber-300 font-mono outline-none focus:border-white/30"
                                  />
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                  <input
                                    type="text"
                                    value={bk.subtitle || ''}
                                    onChange={(e) => updateBook(bk.id, { subtitle: e.target.value })}
                                    placeholder="Subtitle / Tagline"
                                    className="bg-[#18191D] border border-white/10 rounded-lg p-2 text-white/90 outline-none focus:border-white/30"
                                  />
                                  <input
                                    type="text"
                                    value={bk.pdfUrl || bk.purchaseUrl || ''}
                                    onChange={(e) => updateBook(bk.id, { pdfUrl: e.target.value, purchaseUrl: e.target.value })}
                                    placeholder="Read Book / Purchase URL"
                                    className="bg-[#18191D] border border-white/10 rounded-lg p-2 text-white/80 font-mono text-[11px] outline-none focus:border-white/30"
                                  />
                                </div>

                                <div className="flex flex-wrap items-center gap-2.5">
                                  {bk.cover && (
                                    <img src={bk.cover} alt={bk.title || 'Book'} className="h-14 w-10 rounded object-cover border border-white/15 shrink-0" />
                                  )}
                                  <input
                                    type="text"
                                    value={bk.cover || ''}
                                    onChange={(e) => updateBook(bk.id, { cover: e.target.value })}
                                    placeholder="/images/books/..."
                                    className="flex-1 min-w-[180px] bg-[#18191D] border border-white/10 rounded-lg p-2 text-white font-mono text-[11px] outline-none"
                                  />
                                  <label className="cursor-pointer px-3 py-1.5 bg-white text-[#111214] rounded-lg font-semibold flex items-center gap-1.5 hover:bg-white/90">
                                    <Upload className="w-3.5 h-3.5" />
                                    <span>{uploadingKey === `book-${bk.id}` ? 'Uploading...' : 'Upload'}</span>
                                    <input
                                      type="file"
                                      className="hidden"
                                      accept="image/*,.svg"
                                      onChange={(e) => handleDirectUpload(e, { type: 'bookCover', bookId: bk.id })}
                                    />
                                  </label>
                                  <button
                                    type="button"
                                    onClick={() => setPickerTarget({ type: 'bookCover', bookId: bk.id })}
                                    className="px-3 py-1.5 bg-white/[0.06] border border-white/10 rounded-lg text-white flex items-center gap-1.5 hover:bg-white/[0.12]"
                                  >
                                    <ImageIcon className="w-3.5 h-3.5" />
                                    <span>Library</span>
                                  </button>
                                </div>

                                <textarea
                                  rows={2}
                                  value={bk.description || ''}
                                  onChange={(e) => updateBook(bk.id, { description: e.target.value })}
                                  placeholder="Synopsis Description"
                                  className="w-full bg-[#18191D] border border-white/10 rounded-lg p-2 text-white/85 outline-none focus:border-white/30"
                                />
                                <input
                                  type="text"
                                  value={bk.quote || ''}
                                  onChange={(e) => updateBook(bk.id, { quote: e.target.value })}
                                  placeholder="Italic Quote"
                                  className="w-full bg-[#18191D] border border-white/10 rounded-lg p-2 text-amber-200/85 italic outline-none focus:border-white/30"
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      </>
                    ) : selectedSlug === 'team' ? (
                      <>
                        <div className="flex items-center justify-between gap-4 bg-[#111214] border border-white/10 rounded-lg p-3">
                          <div>
                            <div className="font-mono text-[10px] uppercase text-white/60">Hero Marquee Slider Visibility</div>
                            <div className="text-[11px] text-white/45 mt-0.5">Toggle the full-screen skewed faculty slider at the top of /team</div>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setHeroForm((prev) => ({
                                ...prev,
                                cta_secondary_label: prev.cta_secondary_label === 'hidden' ? '' : 'hidden'
                              }))
                            }
                            className={`text-[10px] font-mono uppercase px-3 py-1.5 rounded-full flex items-center gap-1.5 border ${
                              heroForm.cta_secondary_label !== 'hidden'
                                ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'
                                : 'bg-red-500/10 text-red-300 border-red-500/25'
                            }`}
                          >
                            {heroForm.cta_secondary_label !== 'hidden' ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                            <span>{heroForm.cta_secondary_label !== 'hidden' ? 'Visible' : 'Hidden'}</span>
                          </button>
                        </div>

                        <div className="pt-3 border-t border-white/[0.07] space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[10px] uppercase text-white/55">
                              Hero Slider &amp; Faculty Directory Members ({(faculty || []).length})
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                addFaculty({
                                  name: 'New Faculty Member',
                                  title: 'Executive Coach & Facilitator',
                                  category: 'Executive Leadership',
                                  image: '/images/hero_showcase/manny_cap_square.jpg',
                                  bio: 'Faculty biography...',
                                  active: true
                                })
                              }
                              className="px-2.5 py-1 bg-white/[0.08] hover:bg-white/[0.15] text-white rounded-lg text-[11px] font-medium flex items-center gap-1"
                            >
                              <Plus className="w-3 h-3" />
                              <span>Add Member</span>
                            </button>
                          </div>

                          <div className="space-y-3">
                            {(faculty || []).map((member, mIdx) => (
                              <div key={member.id || mIdx} className="bg-[#111214] border border-white/[0.08] rounded-xl p-3.5 space-y-2.5">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="font-mono text-[10px] text-amber-400 font-bold">
                                    MEMBER {String(mIdx + 1).padStart(2, '0')} • {member.category || 'Uncategorized'}
                                  </span>
                                  <div className="flex items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() => updateFaculty(member.id, { active: member.active === false })}
                                      className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full border ${
                                        member.active !== false
                                          ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'
                                          : 'bg-red-500/10 text-red-300 border-red-500/25'
                                      }`}
                                    >
                                      {member.active !== false ? 'Active' : 'Hidden'}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        if (window.confirm(`Delete "${member.name}"?`)) deleteFaculty(member.id);
                                      }}
                                      className="p-1 text-red-400 hover:bg-red-500/10 rounded"
                                      title="Delete member"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                  <input
                                    type="text"
                                    value={member.name || ''}
                                    onChange={(e) => updateFaculty(member.id, { name: e.target.value })}
                                    placeholder="Full Name"
                                    className="bg-[#18191D] border border-white/10 rounded-lg p-2 text-white font-medium outline-none focus:border-white/30"
                                  />
                                  <input
                                    type="text"
                                    value={member.category || ''}
                                    onChange={(e) => updateFaculty(member.id, { category: e.target.value })}
                                    placeholder="Category / Filter Tab (e.g. Clinical, Leadership)"
                                    className="bg-[#18191D] border border-white/10 rounded-lg p-2 text-amber-300 outline-none focus:border-white/30"
                                  />
                                </div>

                                <input
                                  type="text"
                                  value={member.title || ''}
                                  onChange={(e) => updateFaculty(member.id, { title: e.target.value })}
                                  placeholder="Role / Credentials Title"
                                  className="w-full bg-[#18191D] border border-white/10 rounded-lg p-2 text-white/90 outline-none focus:border-white/30"
                                />

                                <div className="flex flex-wrap items-center gap-2.5">
                                  {member.image && (
                                    <img src={member.image} alt={member.name || 'Member'} className="h-12 w-10 rounded object-cover object-top border border-white/15 shrink-0" />
                                  )}
                                  <input
                                    type="text"
                                    value={member.image || ''}
                                    onChange={(e) => updateFaculty(member.id, { image: e.target.value })}
                                    placeholder="/images/team/..."
                                    className="flex-1 min-w-[180px] bg-[#18191D] border border-white/10 rounded-lg p-2 text-white font-mono text-[11px] outline-none"
                                  />
                                  <label className="cursor-pointer px-3 py-1.5 bg-white text-[#111214] rounded-lg font-semibold flex items-center gap-1.5 hover:bg-white/90">
                                    <Upload className="w-3.5 h-3.5" />
                                    <span>{uploadingKey === `faculty-${member.id}` ? 'Uploading...' : 'Upload'}</span>
                                    <input
                                      type="file"
                                      className="hidden"
                                      accept="image/*,.svg"
                                      onChange={(e) => handleDirectUpload(e, { type: 'facultyImage', memberId: member.id })}
                                    />
                                  </label>
                                  <button
                                    type="button"
                                    onClick={() => setPickerTarget({ type: 'facultyImage', memberId: member.id })}
                                    className="px-3 py-1.5 bg-white/[0.06] border border-white/10 rounded-lg text-white flex items-center gap-1.5 hover:bg-white/[0.12]"
                                  >
                                    <ImageIcon className="w-3.5 h-3.5" />
                                    <span>Library</span>
                                  </button>
                                </div>

                                <textarea
                                  rows={2}
                                  value={member.bio || ''}
                                  onChange={(e) => updateFaculty(member.id, { bio: e.target.value })}
                                  placeholder="Full Biography (shown in popup modal)"
                                  className="w-full bg-[#18191D] border border-white/10 rounded-lg p-2 text-white/80 outline-none focus:border-white/30"
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Eyebrow Tagline</label>
                            <input
                              type="text"
                              value={heroForm.eyebrow || ''}
                              onChange={(e) => setHeroForm({ ...heroForm, eyebrow: e.target.value })}
                              className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30"
                            />
                          </div>
                          <div>
                            <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Media Type</label>
                            <select
                              value={heroForm.media_type || 'image'}
                              onChange={(e) => setHeroForm({ ...heroForm, media_type: e.target.value })}
                              className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none"
                            >
                              <option value="image">Image</option>
                              <option value="video">Video (MP4)</option>
                              <option value="canvas">Interactive 3D Canvas</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Hero Headline</label>
                            <input
                              type="text"
                              value={heroForm.title || ''}
                              onChange={(e) => setHeroForm({ ...heroForm, title: e.target.value })}
                              className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30"
                            />
                          </div>
                          <div>
                            <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Highlighted Accent</label>
                            <input
                              type="text"
                              value={heroForm.highlight || ''}
                              onChange={(e) => setHeroForm({ ...heroForm, highlight: e.target.value })}
                              className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Hero Subtitle / Description</label>
                          <textarea
                            rows={3}
                            value={heroForm.subtitle || ''}
                            onChange={(e) => setHeroForm({ ...heroForm, subtitle: e.target.value })}
                            className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30"
                          />
                        </div>
                      </>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Primary CTA Label</label>
                        <input
                          type="text"
                          value={heroForm.cta_primary_label || ''}
                          onChange={(e) => setHeroForm({ ...heroForm, cta_primary_label: e.target.value })}
                          className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Primary CTA Link</label>
                        <input
                          type="text"
                          value={heroForm.cta_primary_link || ''}
                          onChange={(e) => setHeroForm({ ...heroForm, cta_primary_link: e.target.value })}
                          className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white font-mono outline-none"
                        />
                      </div>
                    </div>

                    {/* Hero Media Upload + Picker + Preview */}
                    <div>
                      <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Hero Background / Image</label>
                      <div className="flex flex-wrap gap-2">
                        <input
                          type="text"
                          value={heroForm.media_url || ''}
                          onChange={(e) => setHeroForm({ ...heroForm, media_url: e.target.value })}
                          placeholder="/images/... or /uploads/..."
                          className="flex-1 min-w-[200px] bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white font-mono outline-none"
                        />
                        <label className="cursor-pointer px-3.5 py-2 bg-white text-[#111214] rounded-lg font-semibold flex items-center gap-1.5 hover:bg-white/90">
                          <Upload className="w-3.5 h-3.5" />
                          <span>{uploadingKey === 'hero' ? 'Uploading...' : 'Upload'}</span>
                          <input type="file" className="hidden" accept="image/*,video/mp4,.svg" onChange={(e) => handleDirectUpload(e, { type: 'hero' })} />
                        </label>
                        <button
                          type="button"
                          onClick={() => setPickerTarget({ type: 'hero' })}
                          className="px-3.5 py-2 bg-white/[0.06] border border-white/10 rounded-lg text-white flex items-center gap-1.5 hover:bg-white/[0.12]"
                        >
                          <ImageIcon className="w-3.5 h-3.5" />
                          <span>Library</span>
                        </button>
                      </div>
                      {heroForm.media_url && heroForm.media_type !== 'video' && (
                        <img src={heroForm.media_url} alt="Hero preview" className="mt-3 h-32 rounded-lg object-cover border border-white/10" />
                      )}
                    </div>

                    {selectedSlug === 'founder' && (
                      <div className="pt-3 border-t border-white/[0.07] space-y-3">
                        <div className="flex items-center justify-between">
                          <label className="block font-mono text-[10px] uppercase text-white/50">
                            Docked Hero Stats Strip (Bottom Bar — 4 Items)
                          </label>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {heroStats.map((stat, idx) => (
                            <div key={idx} className="bg-[#111214] border border-white/[0.08] rounded-lg p-3 grid grid-cols-3 gap-2.5">
                              <div>
                                <label className="block font-mono text-[9px] uppercase text-white/40 mb-1">Stat {idx + 1} Value</label>
                                <input
                                  type="text"
                                  value={stat.value || ''}
                                  onChange={(e) => {
                                    const next = [...heroStats];
                                    next[idx] = { ...next[idx], value: e.target.value };
                                    setHeroStats(next);
                                  }}
                                  className="w-full bg-[#18191D] border border-white/10 rounded p-2 text-amber-400 font-bold text-xs outline-none focus:border-white/30"
                                />
                              </div>
                              <div className="col-span-2">
                                <label className="block font-mono text-[9px] uppercase text-white/40 mb-1">Stat {idx + 1} Label</label>
                                <input
                                  type="text"
                                  value={stat.label || ''}
                                  onChange={(e) => {
                                    const next = [...heroStats];
                                    next[idx] = { ...next[idx], label: e.target.value };
                                    setHeroStats(next);
                                  }}
                                  className="w-full bg-[#18191D] border border-white/10 rounded p-2 text-white text-xs outline-none focus:border-white/30"
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* ACCORDIONS 1..N: ALL PAGE CONTENT SECTIONS */}
              {currentStudio.sections.map((secDef) => {
                const sec = sectionForms[secDef.key] || {};
                const open = !isCollapsed(secDef.key);
                const visible = sec.is_visible !== false;

                return (
                  <div key={secDef.key} className="bg-[#18191D] border border-white/[0.08] rounded-xl overflow-hidden">
                    <div className="px-5 py-4 flex items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors">
                      <button
                        type="button"
                        onClick={() => toggleCollapse(secDef.key)}
                        className="flex-1 flex items-center gap-3 text-left min-w-0"
                      >
                        <Layers className="w-4 h-4 text-emerald-400 shrink-0" />
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-white truncate">{secDef.label}</div>
                          <div className="text-[11px] text-white/45 truncate">
                            {sec.title || 'Click to configure section'}
                          </div>
                        </div>
                      </button>

                      <div className="flex items-center gap-3 shrink-0">
                        <button
                          type="button"
                          onClick={() => updateSectionField(secDef.key, 'is_visible', !visible)}
                          className={`text-[10px] font-mono uppercase px-2.5 py-1 rounded-full flex items-center gap-1 border ${
                            visible
                              ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'
                              : 'bg-red-500/10 text-red-300 border-red-500/25'
                          }`}
                        >
                          {visible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                          <span>{visible ? 'Visible' : 'Hidden'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleCollapse(secDef.key)}
                          className="p-1 text-white/50 hover:text-white"
                        >
                          <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} />
                        </button>
                      </div>
                    </div>

                    {open && (
                      <div className="px-5 pb-5 pt-3 border-t border-white/[0.07] space-y-4 text-xs">
                        {!(secDef.hideSectionText || (secDef.hasValueField && !secDef.showSectionText)) && (
                        <div className={secDef.hideSubtitle ? '' : 'grid grid-cols-1 sm:grid-cols-2 gap-4'}>
                          <div>
                            <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Section Title</label>
                            <input
                              type="text"
                              value={sec.title || ''}
                              onChange={(e) => updateSectionField(secDef.key, 'title', e.target.value)}
                              className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30"
                            />
                          </div>
                          {!secDef.hideSubtitle && (
                          <div>
                            <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Section Subtitle / Accent</label>
                            <input
                              type="text"
                              value={sec.subtitle || ''}
                              onChange={(e) => updateSectionField(secDef.key, 'subtitle', e.target.value)}
                              className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30"
                            />
                          </div>
                          )}
                        </div>
                        )}

                        {!(secDef.hideBodyCopy || secDef.hideSectionText || (secDef.hasValueField && !secDef.showSectionText)) && (
                          <div>
                            <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Section Body Copy</label>
                            <textarea
                              rows={3}
                              value={sec.body_text || ''}
                              onChange={(e) => updateSectionField(secDef.key, 'body_text', e.target.value)}
                              className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30"
                            />
                          </div>
                        )}

                        {secDef.hasCta && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">{secDef.ctaLabelText || 'CTA Button Label'}</label>
                              <input
                                type="text"
                                value={sec.cta_label || ''}
                                onChange={(e) => updateSectionField(secDef.key, 'cta_label', e.target.value)}
                                className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none"
                              />
                            </div>
                            <div>
                              <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">{secDef.ctaLinkText || 'CTA Link'}</label>
                              <input
                                type="text"
                                value={sec.cta_link || ''}
                                onChange={(e) => updateSectionField(secDef.key, 'cta_link', e.target.value)}
                                className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white font-mono outline-none"
                              />
                            </div>
                          </div>
                        )}

                        {secDef.hasImage && (
                          <div>
                            <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Section Image</label>
                            <div className="flex flex-wrap gap-2">
                              <input
                                type="text"
                                value={sec.image_url || ''}
                                onChange={(e) => updateSectionField(secDef.key, 'image_url', e.target.value)}
                                placeholder="/images/... or /uploads/..."
                                className="flex-1 min-w-[200px] bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white font-mono outline-none"
                              />
                              <label className="cursor-pointer px-3.5 py-2 bg-white text-[#111214] rounded-lg font-semibold flex items-center gap-1.5 hover:bg-white/90">
                                <Upload className="w-3.5 h-3.5" />
                                <span>{uploadingKey === secDef.key ? 'Uploading...' : 'Upload'}</span>
                                <input type="file" className="hidden" accept="image/*,.svg" onChange={(e) => handleDirectUpload(e, { type: 'section', key: secDef.key })} />
                              </label>
                              <button
                                type="button"
                                onClick={() => setPickerTarget({ type: 'section', key: secDef.key })}
                                className="px-3.5 py-2 bg-white/[0.06] border border-white/10 rounded-lg text-white flex items-center gap-1.5 hover:bg-white/[0.12]"
                              >
                                <ImageIcon className="w-3.5 h-3.5" />
                                <span>Library</span>
                              </button>
                            </div>
                            {sec.image_url && (
                              <img src={sec.image_url} alt={sec.title || secDef.label} className="mt-3 h-32 rounded-lg object-cover border border-white/10" />
                            )}
                          </div>
                        )}

                        {secDef.hasItems && (
                          <div className="pt-3 border-t border-white/[0.07] space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-[10px] uppercase text-white/55">
                                {secDef.itemsLabel || 'Section Items'} ({(sec.extra_json?.items || []).length})
                              </span>
                              {!(secDef.disableAddRow || secDef.hasValueField) && (
                                <button
                                  type="button"
                                  onClick={() => addSectionItem(secDef.key)}
                                  className="px-2.5 py-1 bg-white/[0.08] hover:bg-white/[0.15] text-white rounded-lg text-[11px] font-medium flex items-center gap-1"
                                >
                                  <Plus className="w-3 h-3" />
                                  <span>Add Row</span>
                                </button>
                              )}
                            </div>

                            <div className="space-y-2.5">
                              {(sec.extra_json?.items || []).map((item, itemIdx) => (
                                <div key={itemIdx} className="bg-[#111214] border border-white/[0.08] rounded-xl p-3.5 space-y-2">
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="font-mono text-[10px] text-amber-400 font-bold">
                                      {String(itemIdx + 1).padStart(2, '0')}
                                    </span>
                                    {!(secDef.disableAddRow || secDef.hasValueField) && (
                                      <button
                                        type="button"
                                        onClick={() => removeSectionItem(secDef.key, itemIdx)}
                                        className="p-1 text-red-400 hover:bg-red-500/10 rounded"
                                        title="Remove row"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    )}
                                  </div>
                                  {secDef.hasBenefitIconPicker && (() => {
                                    const activeKey = item.iconKey || BENEFIT_ICON_OPTIONS[itemIdx % 6].key;
                                    const activeLabel = BENEFIT_ICON_OPTIONS.find((o) => o.key === activeKey)?.label || activeKey;
                                    return (
                                      <div className="flex items-center justify-between gap-3 bg-[#18191D]/70 border border-white/[0.06] rounded-lg px-3 py-2">
                                        <div className="flex items-center gap-2.5 min-w-0">
                                          <div className="w-10 h-8 rounded bg-white flex items-center justify-center shrink-0 p-0.5">
                                            {renderBenefitIllustration(activeKey, 'w-9 h-7')}
                                          </div>
                                          <div className="min-w-0">
                                            <div className="font-mono text-[9px] uppercase text-white/40">Isometric Icon</div>
                                            <div className="text-[11px] text-white/85 font-medium truncate">{activeLabel}</div>
                                          </div>
                                        </div>
                                        <button
                                          type="button"
                                          onClick={() => {
                                            setIconSearch('');
                                            setIconPickerTarget({ mode: 'benefit', key: secDef.key, itemIdx, currentKey: activeKey });
                                          }}
                                          className="px-3 py-1.5 rounded-lg bg-white/[0.08] hover:bg-amber-400 hover:text-[#111214] text-white text-[11px] font-medium transition-colors shrink-0"
                                        >
                                          Select Icon
                                        </button>
                                      </div>
                                    );
                                  })()}
                                  {secDef.hasHappyu3dPicker && (() => {
                                    const activeIdx = getHappyu3dIndex(item.iconKey, itemIdx);
                                    const activeOpt = HAPPYU_3D_VECTOR_OPTIONS[activeIdx] || HAPPYU_3D_VECTOR_OPTIONS[0];
                                    return (
                                      <div className="flex items-center justify-between gap-3 bg-[#18191D]/70 border border-white/[0.06] rounded-lg px-3 py-2">
                                        <div className="flex items-center gap-2.5 min-w-0">
                                          <div className="w-10 h-10 rounded-lg bg-[#0A0A0A] border border-white/10 flex items-center justify-center shrink-0 overflow-hidden">
                                            <div className="scale-[0.24] origin-center pointer-events-none">
                                              <SculptedArtwork index={activeIdx} active={true} />
                                            </div>
                                          </div>
                                          <div className="min-w-0">
                                            <div className="font-mono text-[9px] uppercase text-white/40">3D Vector Icon</div>
                                            <div className="text-[11px] text-white/85 font-medium truncate">{activeOpt.label}</div>
                                          </div>
                                        </div>
                                        <button
                                          type="button"
                                          onClick={() => {
                                            setIconSearch('');
                                            setIconPickerTarget({ mode: 'happyu3d', key: secDef.key, itemIdx, currentKey: activeOpt.key });
                                          }}
                                          className="px-3 py-1.5 rounded-lg bg-white/[0.08] hover:bg-amber-400 hover:text-[#111214] text-white text-[11px] font-medium transition-colors shrink-0"
                                        >
                                          Select 3D Vector
                                        </button>
                                      </div>
                                    );
                                  })()}
                                  {secDef.hasLucideIconPicker && (() => {
                                    const activeKey = item.iconKey || secDef.defaultIcons?.[itemIdx % (secDef.defaultIcons?.length || 1)] || 'Sparkles';
                                    const ActiveIcon = getLucideIcon(activeKey);
                                    const activeLabel = LUCIDE_ICON_LIBRARY.find((o) => o.key === activeKey)?.label || activeKey;
                                    return (
                                      <div className="flex items-center justify-between gap-3 bg-[#18191D]/70 border border-white/[0.06] rounded-lg px-3 py-2">
                                        <div className="flex items-center gap-2.5 min-w-0">
                                          <div className="w-8 h-8 rounded-lg bg-amber-400/15 border border-amber-400/30 text-amber-300 flex items-center justify-center shrink-0">
                                            <ActiveIcon className="w-4 h-4 stroke-[1.6]" />
                                          </div>
                                          <div className="min-w-0">
                                            <div className="font-mono text-[9px] uppercase text-white/40">Point Icon</div>
                                            <div className="text-[11px] text-white/85 font-medium truncate">{activeLabel}</div>
                                          </div>
                                        </div>
                                        <button
                                          type="button"
                                          onClick={() => {
                                            setIconSearch('');
                                            setIconPickerTarget({ mode: 'lucide', key: secDef.key, itemIdx, currentKey: activeKey });
                                          }}
                                          className="px-3 py-1.5 rounded-lg bg-white/[0.08] hover:bg-amber-400 hover:text-[#111214] text-white text-[11px] font-medium transition-colors shrink-0"
                                        >
                                          Select Icon
                                        </button>
                                      </div>
                                    );
                                  })()}
                                  {secDef.hasValueField ? (
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                      <input
                                        type="text"
                                        value={item.value || ''}
                                        onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'value', e.target.value)}
                                        placeholder="Value (e.g. +31%)"
                                        className="bg-[#18191D] border border-white/10 rounded-lg p-2 text-amber-400 font-bold outline-none focus:border-white/30"
                                      />
                                      <input
                                        type="text"
                                        value={item.title || ''}
                                        onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'title', e.target.value)}
                                        placeholder="Label"
                                        className="sm:col-span-2 bg-[#18191D] border border-white/10 rounded-lg p-2 text-white font-medium outline-none focus:border-white/30"
                                      />
                                    </div>
                                  ) : secDef.hasPillarFields ? (
                                    <div className="space-y-2">
                                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                        <input
                                          type="text"
                                          value={item.tag || ''}
                                          onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'tag', e.target.value)}
                                          placeholder="Category Tag"
                                          className="bg-[#18191D] border border-white/10 rounded-lg p-2 text-white/80 outline-none focus:border-white/30"
                                        />
                                        <input
                                          type="text"
                                          value={item.metric || ''}
                                          onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'metric', e.target.value)}
                                          placeholder="Metric Pill"
                                          className="bg-[#18191D] border border-white/10 rounded-lg p-2 text-amber-300 outline-none focus:border-white/30"
                                        />
                                      </div>
                                      <input
                                        type="text"
                                        value={item.title || ''}
                                        onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'title', e.target.value)}
                                        placeholder="Pillar Title"
                                        className="w-full bg-[#18191D] border border-white/10 rounded-lg p-2 text-white font-medium outline-none focus:border-white/30"
                                      />
                                      <textarea
                                        rows={3}
                                        value={item.desc || ''}
                                        onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'desc', e.target.value)}
                                        placeholder="Pillar Description"
                                        className="w-full bg-[#18191D] border border-white/10 rounded-lg p-2 text-white/85 outline-none focus:border-white/30"
                                      />
                                      {secDef.hasPracticesField && (
                                        <div>
                                          <label className="block font-mono text-[9px] uppercase text-white/45 mb-1">
                                            Actionable Enterprise Protocols (1 per line)
                                          </label>
                                          <textarea
                                            rows={3}
                                            value={item.practicesText || ''}
                                            onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'practicesText', e.target.value)}
                                            placeholder="One protocol per line..."
                                            className="w-full bg-[#18191D] border border-white/10 rounded-lg p-2 text-white/85 outline-none focus:border-white/30"
                                          />
                                        </div>
                                      )}
                                      {secDef.hasBreakdownField && (
                                        <div className="space-y-2">
                                          <div>
                                            <label className="block font-mono text-[9px] uppercase text-white/45 mb-1">
                                              Collapsed Tab Teaser
                                            </label>
                                            <input
                                              type="text"
                                              value={item.teaser || ''}
                                              onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'teaser', e.target.value)}
                                              placeholder="Short teaser shown when tab is collapsed..."
                                              className="w-full bg-[#18191D] border border-white/10 rounded-lg p-2 text-white/85 outline-none focus:border-white/30"
                                            />
                                          </div>
                                          <div>
                                            <label className="block font-mono text-[9px] uppercase text-white/45 mb-1">
                                              3-Column Breakdown Items (1 per line — format: Title: Description)
                                            </label>
                                            <textarea
                                              rows={4}
                                              value={item.breakdownText || ''}
                                              onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'breakdownText', e.target.value)}
                                              placeholder="Title: Description (one per line)..."
                                              className="w-full bg-[#18191D] border border-white/10 rounded-lg p-2 text-white/85 outline-none focus:border-white/30"
                                            />
                                          </div>
                                        </div>
                                      )}
                                      {secDef.hasItemImage && (
                                        <div className="space-y-2 pt-1">
                                          <div className="flex flex-wrap gap-2">
                                            <input
                                              type="text"
                                              value={item.image || ''}
                                              onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'image', e.target.value)}
                                              placeholder="/images/... or /uploads/..."
                                              className="flex-1 min-w-[200px] bg-[#18191D] border border-white/10 rounded-lg p-2 text-white font-mono outline-none"
                                            />
                                            <label className="cursor-pointer px-3 py-1.5 bg-white text-[#111214] rounded-lg font-semibold flex items-center gap-1.5 hover:bg-white/90">
                                              <Upload className="w-3.5 h-3.5" />
                                              <span>{uploadingKey === `${secDef.key}-${itemIdx}` ? 'Uploading...' : 'Upload'}</span>
                                              <input
                                                type="file"
                                                className="hidden"
                                                accept="image/*,.svg"
                                                onChange={(e) => handleDirectUpload(e, { type: 'sectionItem', key: secDef.key, itemIdx })}
                                              />
                                            </label>
                                            <button
                                              type="button"
                                              onClick={() => setPickerTarget({ type: 'sectionItem', key: secDef.key, itemIdx })}
                                              className="px-3 py-1.5 bg-white/[0.06] border border-white/10 rounded-lg text-white flex items-center gap-1.5 hover:bg-white/[0.12]"
                                            >
                                              <ImageIcon className="w-3.5 h-3.5" />
                                              <span>Library</span>
                                            </button>
                                          </div>
                                          {item.image && (
                                            <img src={item.image} alt={item.title || 'Pillar'} className="h-24 rounded-lg object-cover border border-white/10" />
                                          )}
                                        </div>
                                      )}
                                    </div>
                                  ) : secDef.hasMatrixFields ? (
                                    <div className="space-y-3">
                                      <div>
                                        <label className="block font-mono text-[9px] uppercase text-white/45 mb-1">Domain Tab Label</label>
                                        <input
                                          type="text"
                                          value={item.title || ''}
                                          onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'title', e.target.value)}
                                          placeholder="Domain Title"
                                          className="w-full bg-[#18191D] border border-white/10 rounded-lg p-2 text-white font-medium outline-none focus:border-white/30"
                                        />
                                      </div>

                                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {/* Left Card Controls */}
                                        <div className="bg-[#18191D]/60 border border-white/[0.06] rounded-lg p-3 space-y-2.5">
                                          <div className="font-mono text-[9px] uppercase text-amber-300 font-bold">Left Card (Problem Audit)</div>
                                          <div>
                                            <label className="block font-mono text-[9px] uppercase text-white/45 mb-1">Diagnostic Summary Paragraph</label>
                                            <textarea
                                              rows={3}
                                              value={item.problemSummary || ''}
                                              onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'problemSummary', e.target.value)}
                                              placeholder="Summary paragraph under the heading..."
                                              className="w-full bg-[#18191D] border border-white/10 rounded-lg p-2 text-white/85 outline-none focus:border-white/30"
                                            />
                                          </div>
                                          <div>
                                            <label className="block font-mono text-[9px] uppercase text-white/45 mb-1">Attribute Tags (comma-separated)</label>
                                            <input
                                              type="text"
                                              value={item.tagsText || ''}
                                              onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'tagsText', e.target.value)}
                                              placeholder="Executive Audit, Somatic Friction, EBITDA Drag"
                                              className="w-full bg-[#18191D] border border-white/10 rounded-lg p-2 text-white/85 outline-none focus:border-white/30"
                                            />
                                          </div>
                                          <div>
                                            <label className="block font-mono text-[9px] uppercase text-white/45 mb-1">
                                              Problems Identified (Line 1 = Heading, Lines 2+ = Bullets)
                                            </label>
                                            <textarea
                                              rows={5}
                                              value={item.problemsText || ''}
                                              onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'problemsText', e.target.value)}
                                              placeholder="Line 1 = Card Heading&#10;Lines 2+ = Bullet points..."
                                              className="w-full bg-[#18191D] border border-white/10 rounded-lg p-2 text-white/85 outline-none focus:border-white/30"
                                            />
                                          </div>
                                        </div>

                                        {/* Right Card Controls */}
                                        <div className="bg-[#18191D]/60 border border-white/[0.06] rounded-lg p-3 space-y-2.5">
                                          <div className="font-mono text-[9px] uppercase text-emerald-300 font-bold">Right Card (HQX Architecture)</div>
                                          <div>
                                            <label className="block font-mono text-[9px] uppercase text-white/45 mb-1">Right Card Heading</label>
                                            <input
                                              type="text"
                                              value={item.solutionTitle || ''}
                                              onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'solutionTitle', e.target.value)}
                                              placeholder="Validated HQX Architecture"
                                              className="w-full bg-[#18191D] border border-white/10 rounded-lg p-2 text-white outline-none focus:border-white/30"
                                            />
                                          </div>
                                          <div>
                                            <label className="block font-mono text-[9px] uppercase text-white/45 mb-1">
                                              Strategic Interventions (Line 1 = Lead Line, Lines 2+ = Checkmarks)
                                            </label>
                                            <textarea
                                              rows={5}
                                              value={item.interventionsText || ''}
                                              onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'interventionsText', e.target.value)}
                                              placeholder="Line 1 = Lead line&#10;Lines 2+ = Checkmark items..."
                                              className="w-full bg-[#18191D] border border-white/10 rounded-lg p-2 text-white/85 outline-none focus:border-white/30"
                                            />
                                          </div>
                                          <div>
                                            <label className="block font-mono text-[9px] uppercase text-white/45 mb-1">Footer Protocol Note</label>
                                            <input
                                              type="text"
                                              value={item.protocolNote || ''}
                                              onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'protocolNote', e.target.value)}
                                              placeholder="HQX Behavioral Protocol • Empirically Calibrated"
                                              className="w-full bg-[#18191D] border border-white/10 rounded-lg p-2 text-white/85 outline-none focus:border-white/30"
                                            />
                                          </div>
                                          <div className="grid grid-cols-2 gap-2">
                                            <div>
                                              <label className="block font-mono text-[9px] uppercase text-white/45 mb-1">Button Label</label>
                                              <input
                                                type="text"
                                                value={item.ctaLabel || ''}
                                                onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'ctaLabel', e.target.value)}
                                                placeholder="Solution"
                                                className="w-full bg-[#18191D] border border-white/10 rounded-lg p-2 text-white outline-none focus:border-white/30"
                                              />
                                            </div>
                                            <div>
                                              <label className="block font-mono text-[9px] uppercase text-white/45 mb-1">Button Link</label>
                                              <input
                                                type="text"
                                                value={item.ctaLink || ''}
                                                onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'ctaLink', e.target.value)}
                                                placeholder="/well-being-ethos"
                                                className="w-full bg-[#18191D] border border-white/10 rounded-lg p-2 text-white font-mono outline-none focus:border-white/30"
                                              />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  ) : secDef.hasComparisonCols ? (
                                    <div className="space-y-2">
                                      <input
                                        type="text"
                                        value={item.title || ''}
                                        onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'title', e.target.value)}
                                        placeholder="Comparison Criteria"
                                        className="w-full bg-[#18191D] border border-white/10 rounded-lg p-2 text-white font-medium outline-none focus:border-white/30"
                                      />
                                      <div className="flex flex-wrap gap-4 pt-1 text-[11px] text-white/75">
                                        <label className="inline-flex items-center gap-1.5 cursor-pointer">
                                          <input
                                            type="checkbox"
                                            checked={Boolean(item.hqx)}
                                            onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'hqx', e.target.checked)}
                                          />
                                          <span className="text-amber-300 font-semibold">HQX™</span>
                                        </label>
                                        <label className="inline-flex items-center gap-1.5 cursor-pointer">
                                          <input
                                            type="checkbox"
                                            checked={Boolean(item.traditional)}
                                            onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'traditional', e.target.checked)}
                                          />
                                          <span>Leading Corporate Wellness</span>
                                        </label>
                                        <label className="inline-flex items-center gap-1.5 cursor-pointer">
                                          <input
                                            type="checkbox"
                                            checked={Boolean(item.apps)}
                                            onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'apps', e.target.checked)}
                                          />
                                          <span>All-in-One Apps & Perks</span>
                                        </label>
                                      </div>
                                    </div>
                                  ) : secDef.hasIndustryFields ? (
                                    <div className="space-y-2.5">
                                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                        <input
                                          type="text"
                                          value={item.title || ''}
                                          onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'title', e.target.value)}
                                          placeholder="Industry Title"
                                          className="bg-[#18191D] border border-white/10 rounded-lg p-2 text-white font-medium outline-none focus:border-white/30"
                                        />
                                        <input
                                          type="text"
                                          value={item.metric || ''}
                                          onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'metric', e.target.value)}
                                          placeholder="Impact Metric"
                                          className="bg-[#18191D] border border-white/10 rounded-lg p-2 text-amber-300 outline-none focus:border-white/30"
                                        />
                                      </div>
                                      <div className="flex flex-wrap gap-2">
                                        <input
                                          type="text"
                                          value={item.image || ''}
                                          onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'image', e.target.value)}
                                          placeholder="/images/... or /uploads/..."
                                          className="flex-1 min-w-[200px] bg-[#18191D] border border-white/10 rounded-lg p-2 text-white font-mono outline-none"
                                        />
                                        <label className="cursor-pointer px-3 py-1.5 bg-white text-[#111214] rounded-lg font-semibold flex items-center gap-1.5 hover:bg-white/90">
                                          <Upload className="w-3.5 h-3.5" />
                                          <span>{uploadingKey === `${secDef.key}-${itemIdx}` ? 'Uploading...' : 'Upload'}</span>
                                          <input
                                            type="file"
                                            className="hidden"
                                            accept="image/*,.svg"
                                            onChange={(e) => handleDirectUpload(e, { type: 'sectionItem', key: secDef.key, itemIdx })}
                                          />
                                        </label>
                                        <button
                                          type="button"
                                          onClick={() => setPickerTarget({ type: 'sectionItem', key: secDef.key, itemIdx })}
                                          className="px-3 py-1.5 bg-white/[0.06] border border-white/10 rounded-lg text-white flex items-center gap-1.5 hover:bg-white/[0.12]"
                                        >
                                          <ImageIcon className="w-3.5 h-3.5" />
                                          <span>Library</span>
                                        </button>
                                      </div>
                                      {item.image && (
                                        <img src={item.image} alt={item.title || 'Industry'} className="h-24 rounded-lg object-cover border border-white/10" />
                                      )}
                                      <textarea
                                        rows={3}
                                        value={item.whatWeDid || ''}
                                        onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'whatWeDid', e.target.value)}
                                        placeholder="What We Did"
                                        className="w-full bg-[#18191D] border border-white/10 rounded-lg p-2 text-white/85 outline-none focus:border-white/30"
                                      />
                                      <textarea
                                        rows={3}
                                        value={item.howItWasImpactful || ''}
                                        onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'howItWasImpactful', e.target.value)}
                                        placeholder="How It Was Impactful"
                                        className="w-full bg-[#18191D] border border-white/10 rounded-lg p-2 text-white/85 outline-none focus:border-white/30"
                                      />
                                    </div>
                                  ) : (
                                    <>
                                      <div className={(secDef.hasLocationField || secDef.hasSubtitleField) ? 'grid grid-cols-1 sm:grid-cols-2 gap-2.5' : ''}>
                                        <input
                                          type="text"
                                          value={item.title || ''}
                                          onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'title', e.target.value)}
                                          placeholder="Row Title"
                                          className="w-full bg-[#18191D] border border-white/10 rounded-lg p-2 text-white font-medium outline-none focus:border-white/30"
                                        />
                                        {secDef.hasSubtitleField && (
                                          <input
                                            type="text"
                                            value={item.subtitle || ''}
                                            onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'subtitle', e.target.value)}
                                            placeholder={secDef.subtitlePlaceholder || 'Subtitle'}
                                            className="w-full bg-[#18191D] border border-white/10 rounded-lg p-2 text-amber-300 outline-none focus:border-white/30"
                                          />
                                        )}
                                        {secDef.hasLocationField && (
                                          <input
                                            type="text"
                                            value={item.location || ''}
                                            onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'location', e.target.value)}
                                            placeholder={secDef.locationPlaceholder || 'Location (e.g. Mumbai)'}
                                            className="w-full bg-[#18191D] border border-white/10 rounded-lg p-2 text-amber-300 outline-none focus:border-white/30"
                                          />
                                        )}
                                      </div>
                                      {secDef.hasWorkshopFields && (
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                          <input
                                            type="text"
                                            value={item.expertName || ''}
                                            onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'expertName', e.target.value)}
                                            placeholder="Expert Name"
                                            className="bg-[#18191D] border border-white/10 rounded-lg p-2 text-white outline-none focus:border-white/30"
                                          />
                                          <input
                                            type="text"
                                            value={item.expertRole || ''}
                                            onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'expertRole', e.target.value)}
                                            placeholder="Expert Role"
                                            className="bg-[#18191D] border border-white/10 rounded-lg p-2 text-amber-300 outline-none focus:border-white/30"
                                          />
                                          <input
                                            type="text"
                                            value={item.duration || ''}
                                            onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'duration', e.target.value)}
                                            placeholder="Duration (e.g. Full Day)"
                                            className="bg-[#18191D] border border-white/10 rounded-lg p-2 text-white/85 outline-none focus:border-white/30"
                                          />
                                          <input
                                            type="text"
                                            value={item.target || ''}
                                            onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'target', e.target.value)}
                                            placeholder="Target Audience"
                                            className="bg-[#18191D] border border-white/10 rounded-lg p-2 text-white/85 outline-none focus:border-white/30"
                                          />
                                        </div>
                                      )}
                                      {secDef.hasKeynoteTrackFields && (
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                          <input
                                            type="text"
                                            value={item.duration || ''}
                                            onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'duration', e.target.value)}
                                            placeholder="Duration (e.g. 60 - 90 Minutes)"
                                            className="bg-[#18191D] border border-white/10 rounded-lg p-2 text-amber-300 outline-none focus:border-white/30"
                                          />
                                          <input
                                            type="text"
                                            value={item.audience || ''}
                                            onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'audience', e.target.value)}
                                            placeholder="Target Audience"
                                            className="bg-[#18191D] border border-white/10 rounded-lg p-2 text-white/85 outline-none focus:border-white/30"
                                          />
                                        </div>
                                      )}
                                      {secDef.hasEventFields && (
                                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                          <input
                                            type="text"
                                            value={item.city || ''}
                                            onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'city', e.target.value)}
                                            placeholder="City / Venue"
                                            className="bg-[#18191D] border border-white/10 rounded-lg p-2 text-amber-300 outline-none focus:border-white/30"
                                          />
                                          <input
                                            type="text"
                                            value={item.category || ''}
                                            onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'category', e.target.value)}
                                            placeholder="Category Badge"
                                            className="bg-[#18191D] border border-white/10 rounded-lg p-2 text-white/85 outline-none focus:border-white/30"
                                          />
                                          <input
                                            type="text"
                                            value={item.group || ''}
                                            onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'group', e.target.value)}
                                            placeholder="Filter Group (Townhall/TEDx/Media/Literature)"
                                            className="bg-[#18191D] border border-white/10 rounded-lg p-2 text-white/85 outline-none focus:border-white/30"
                                          />
                                        </div>
                                      )}
                                      {secDef.hasCourseFields && (
                                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                          <input
                                            type="text"
                                            value={item.duration || ''}
                                            onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'duration', e.target.value)}
                                            placeholder="Duration (e.g. 100 Days)"
                                            className="bg-[#18191D] border border-white/10 rounded-lg p-2 text-amber-300 outline-none focus:border-white/30"
                                          />
                                          <input
                                            type="text"
                                            value={item.price || ''}
                                            onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'price', e.target.value)}
                                            placeholder="Pricing / Format"
                                            className="bg-[#18191D] border border-white/10 rounded-lg p-2 text-white/85 outline-none focus:border-white/30"
                                          />
                                          <input
                                            type="text"
                                            value={item.badge || ''}
                                            onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'badge', e.target.value)}
                                            placeholder="Badge Label"
                                            className="bg-[#18191D] border border-white/10 rounded-lg p-2 text-white/85 outline-none focus:border-white/30"
                                          />
                                        </div>
                                      )}
                                      {secDef.hasMediaFields && (
                                        <input
                                          type="text"
                                          value={item.publication || ''}
                                          onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'publication', e.target.value)}
                                          placeholder="Publication / Outlet Name"
                                          className="w-full bg-[#18191D] border border-white/10 rounded-lg p-2 text-amber-300 outline-none focus:border-white/30"
                                        />
                                      )}
                                      {!secDef.singleLineItem && (
                                        <textarea
                                          rows={2}
                                          value={item.desc || ''}
                                          onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'desc', e.target.value)}
                                          placeholder="Row Description"
                                          className="w-full bg-[#18191D] border border-white/10 rounded-lg p-2 text-white/85 outline-none focus:border-white/30"
                                        />
                                      )}
                                      {secDef.hasItemImage && (
                                        <div className="space-y-2 pt-1">
                                          <div className="flex flex-wrap gap-2">
                                            <input
                                              type="text"
                                              value={item.image || ''}
                                              onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'image', e.target.value)}
                                              placeholder="/images/... or /uploads/..."
                                              className="flex-1 min-w-[200px] bg-[#18191D] border border-white/10 rounded-lg p-2 text-white font-mono outline-none"
                                            />
                                            <label className="cursor-pointer px-3 py-1.5 bg-white text-[#111214] rounded-lg font-semibold flex items-center gap-1.5 hover:bg-white/90">
                                              <Upload className="w-3.5 h-3.5" />
                                              <span>{uploadingKey === `${secDef.key}-${itemIdx}` ? 'Uploading...' : 'Upload'}</span>
                                              <input
                                                type="file"
                                                className="hidden"
                                                accept="image/*,.svg"
                                                onChange={(e) => handleDirectUpload(e, { type: 'sectionItem', key: secDef.key, itemIdx })}
                                              />
                                            </label>
                                            <button
                                              type="button"
                                              onClick={() => setPickerTarget({ type: 'sectionItem', key: secDef.key, itemIdx })}
                                              className="px-3 py-1.5 bg-white/[0.06] border border-white/10 rounded-lg text-white flex items-center gap-1.5 hover:bg-white/[0.12]"
                                            >
                                              <ImageIcon className="w-3.5 h-3.5" />
                                              <span>Library</span>
                                            </button>
                                          </div>
                                          {item.image && (
                                            <img src={item.image} alt={item.title || 'Item'} className="h-20 rounded-lg object-cover border border-white/10" />
                                          )}
                                        </div>
                                      )}
                                      {secDef.hasRoiTelemetry && (
                                        <div className="pt-2 mt-2 border-t border-white/[0.06] space-y-2.5">
                                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                            <div>
                                              <label className="block font-mono text-[9px] uppercase text-white/45 mb-1">Big HUD Stat</label>
                                              <input
                                                type="text"
                                                value={item.bigStat || ''}
                                                onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'bigStat', e.target.value)}
                                                placeholder="365 Days"
                                                className="w-full bg-[#18191D] border border-white/10 rounded-lg p-2 text-amber-300 font-semibold outline-none focus:border-white/30"
                                              />
                                            </div>
                                            <div>
                                              <label className="block font-mono text-[9px] uppercase text-white/45 mb-1">Yellow Box Title</label>
                                              <input
                                                type="text"
                                                value={item.kpi1Label || ''}
                                                onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'kpi1Label', e.target.value)}
                                                placeholder="Intrinsic Alignment"
                                                className="w-full bg-[#18191D] border border-white/10 rounded-lg p-2 text-white outline-none focus:border-white/30"
                                              />
                                            </div>
                                            <div>
                                              <label className="block font-mono text-[9px] uppercase text-white/45 mb-1">Yellow Box Value</label>
                                              <input
                                                type="text"
                                                value={item.kpi1Val || ''}
                                                onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'kpi1Val', e.target.value)}
                                                placeholder="+38%"
                                                className="w-full bg-[#18191D] border border-white/10 rounded-lg p-2 text-amber-300 font-bold outline-none focus:border-white/30"
                                              />
                                            </div>
                                          </div>
                                          <input
                                            type="text"
                                            value={item.kpi1Sub || ''}
                                            onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'kpi1Sub', e.target.value)}
                                            placeholder="Yellow Box Description"
                                            className="w-full bg-[#18191D] border border-white/10 rounded-lg p-2 text-white/80 outline-none focus:border-white/30"
                                          />
                                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                            <div>
                                              <label className="block font-mono text-[9px] uppercase text-white/45 mb-1">Dark Box Title</label>
                                              <input
                                                type="text"
                                                value={item.kpi2Label || ''}
                                                onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'kpi2Label', e.target.value)}
                                                placeholder="Value Adoption Rate"
                                                className="w-full bg-[#18191D] border border-white/10 rounded-lg p-2 text-white outline-none focus:border-white/30"
                                              />
                                            </div>
                                            <div>
                                              <label className="block font-mono text-[9px] uppercase text-white/45 mb-1">Dark Box Value</label>
                                              <input
                                                type="text"
                                                value={item.kpi2Val || ''}
                                                onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'kpi2Val', e.target.value)}
                                                placeholder="92%"
                                                className="w-full bg-[#18191D] border border-white/10 rounded-lg p-2 text-white font-bold outline-none focus:border-white/30"
                                              />
                                            </div>
                                          </div>
                                          <input
                                            type="text"
                                            value={item.kpi2Sub || ''}
                                            onChange={(e) => updateSectionItem(secDef.key, itemIdx, 'kpi2Sub', e.target.value)}
                                            placeholder="Dark Box Description"
                                            className="w-full bg-[#18191D] border border-white/10 rounded-lg p-2 text-white/80 outline-none focus:border-white/30"
                                          />
                                        </div>
                                      )}
                                    </>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {secDef.hasPodcastManager && (
                          <div className="pt-3 border-t border-white/[0.07] space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-[10px] uppercase text-white/55">
                                Podcast Episodes &amp; YouTube Links ({(podcasts || []).length})
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  addPodcast({
                                    youtubeId: 'gDlgkcZNI1k',
                                    title: 'New HQX Podcast Episode',
                                    guest: 'Guest Name',
                                    category: 'Leadership & Well-Being',
                                    duration: '45:00',
                                    date: '2026',
                                    publication: 'HQX Podcast',
                                    summary: 'Episode summary...'
                                  })
                                }
                                className="px-2.5 py-1 bg-white/[0.08] hover:bg-white/[0.15] text-white rounded-lg text-[11px] font-medium flex items-center gap-1"
                              >
                                <Plus className="w-3 h-3" />
                                <span>Add Episode</span>
                              </button>
                            </div>

                            <div className="space-y-2.5">
                              {(podcasts || []).map((pod, podIdx) => (
                                <div key={pod.id || podIdx} className="bg-[#111214] border border-white/[0.08] rounded-xl p-3.5 space-y-2.5">
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="font-mono text-[10px] text-amber-400 font-bold">
                                      EP {String(podIdx + 1).padStart(2, '0')} • ID: {pod.youtubeId || '—'}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        if (window.confirm(`Delete "${pod.title}"?`)) deletePodcast(pod.id);
                                      }}
                                      className="p-1 text-red-400 hover:bg-red-500/10 rounded"
                                      title="Delete episode"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>

                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                    <input
                                      type="text"
                                      value={
                                        pod.youtubeId
                                          ? pod.youtubeId.startsWith('http')
                                            ? pod.youtubeId
                                            : `https://www.youtube.com/watch?v=${pod.youtubeId}`
                                          : ''
                                      }
                                      onChange={(e) => updatePodcast(pod.id, { youtubeId: extractYouTubeId(e.target.value) })}
                                      placeholder="https://www.youtube.com/watch?v=..."
                                      className="bg-[#18191D] border border-white/10 rounded-lg p-2 text-amber-300 font-mono text-[11px] outline-none focus:border-white/30"
                                    />
                                    <input
                                      type="text"
                                      value={pod.title || ''}
                                      onChange={(e) => updatePodcast(pod.id, { title: e.target.value })}
                                      placeholder="Episode Title"
                                      className="bg-[#18191D] border border-white/10 rounded-lg p-2 text-white font-medium outline-none focus:border-white/30"
                                    />
                                  </div>

                                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                    <input
                                      type="text"
                                      value={pod.guest || ''}
                                      onChange={(e) => updatePodcast(pod.id, { guest: e.target.value })}
                                      placeholder="Guest Name"
                                      className="bg-[#18191D] border border-white/10 rounded-lg p-2 text-white/90 outline-none focus:border-white/30"
                                    />
                                    <input
                                      type="text"
                                      value={pod.category || ''}
                                      onChange={(e) => updatePodcast(pod.id, { category: e.target.value })}
                                      placeholder="Guest Role / Category"
                                      className="bg-[#18191D] border border-white/10 rounded-lg p-2 text-white/80 outline-none focus:border-white/30"
                                    />
                                    <div className="grid grid-cols-2 gap-2">
                                      <input
                                        type="text"
                                        value={pod.duration || ''}
                                        onChange={(e) => updatePodcast(pod.id, { duration: e.target.value })}
                                        placeholder="45:00"
                                        className="bg-[#18191D] border border-white/10 rounded-lg p-2 text-white/80 font-mono text-[11px] outline-none focus:border-white/30"
                                      />
                                      <input
                                        type="text"
                                        value={pod.date || ''}
                                        onChange={(e) => updatePodcast(pod.id, { date: e.target.value })}
                                        placeholder="Date / Season"
                                        className="bg-[#18191D] border border-white/10 rounded-lg p-2 text-white/80 font-mono text-[11px] outline-none focus:border-white/30"
                                      />
                                    </div>
                                  </div>

                                  <textarea
                                    rows={2}
                                    value={pod.summary || ''}
                                    onChange={(e) => updatePodcast(pod.id, { summary: e.target.value })}
                                    placeholder="Episode Summary"
                                    className="w-full bg-[#18191D] border border-white/10 rounded-lg p-2 text-white/80 outline-none focus:border-white/30"
                                  />
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            /* SEO & SOCIAL PREVIEW (SMM) TAB */
            <div className="space-y-6 text-xs">
              <div className="bg-[#18191D] border border-white/[0.08] rounded-xl p-6 space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-white">Search Engine Optimization (SEO)</h3>
                  <p className="text-[11px] text-white/45 mt-0.5">
                    Configure Google search title, meta description, keywords, canonical URL, and indexing rules for {currentStudio.label}.
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="font-mono text-[10px] uppercase text-white/50">Meta Title (Recommended 50–60 chars)</label>
                    <span className={`font-mono text-[10px] ${(seoForm.meta_title || '').length > 65 ? 'text-amber-400' : 'text-white/40'}`}>
                      {(seoForm.meta_title || '').length} chars
                    </span>
                  </div>
                  <input
                    type="text"
                    value={seoForm.meta_title || ''}
                    onChange={(e) => setSeoForm({ ...seoForm, meta_title: e.target.value })}
                    className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="font-mono text-[10px] uppercase text-white/50">Meta Description (Recommended 140–160 chars)</label>
                    <span className={`font-mono text-[10px] ${(seoForm.meta_description || '').length > 165 ? 'text-amber-400' : 'text-white/40'}`}>
                      {(seoForm.meta_description || '').length} chars
                    </span>
                  </div>
                  <textarea
                    rows={3}
                    value={seoForm.meta_description || ''}
                    onChange={(e) => setSeoForm({ ...seoForm, meta_description: e.target.value })}
                    className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Focus Keywords (comma-separated)</label>
                  <input
                    type="text"
                    value={seoForm.keywords || ''}
                    onChange={(e) => setSeoForm({ ...seoForm, keywords: e.target.value })}
                    placeholder="Manny Anchan, HQX, Corporate Well-Being, Eudaimonic Transformation"
                    className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Search Engine Crawlability (Robots)</label>
                    <select
                      value={seoForm.robots || 'index, follow'}
                      onChange={(e) => setSeoForm({ ...seoForm, robots: e.target.value })}
                      className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none"
                    >
                      <option value="index, follow">index, follow (Allow Crawling &amp; Indexing)</option>
                      <option value="noindex, follow">noindex, follow (Hide from Search, Follow Links)</option>
                      <option value="noindex, nofollow">noindex, nofollow (Block Crawling)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Canonical URL (Optional Override)</label>
                    <input
                      type="text"
                      value={seoForm.canonical_url || ''}
                      onChange={(e) => setSeoForm({ ...seoForm, canonical_url: e.target.value })}
                      placeholder={`https://happinesssamurai.com${currentStudio.route}`}
                      className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white font-mono outline-none focus:border-white/30"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-[#18191D] border border-white/[0.08] rounded-xl p-6 space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-white">Social Media Marketing (Open Graph &amp; X / Twitter)</h3>
                  <p className="text-[11px] text-white/45 mt-0.5">
                    Customize how this page appears when shared on LinkedIn, WhatsApp, Facebook, and X (Twitter).
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Social Share Title (Defaults to Meta Title)</label>
                    <input
                      type="text"
                      value={seoForm.og_title || ''}
                      onChange={(e) => setSeoForm({ ...seoForm, og_title: e.target.value })}
                      placeholder={seoForm.meta_title || ''}
                      className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">X / Twitter Card</label>
                      <select
                        value={seoForm.twitter_card || 'summary_large_image'}
                        onChange={(e) => setSeoForm({ ...seoForm, twitter_card: e.target.value })}
                        className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none"
                      >
                        <option value="summary_large_image">Large Image Card</option>
                        <option value="summary">Compact Summary</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">X Handle</label>
                      <input
                        type="text"
                        value={seoForm.twitter_handle || '@MannyAnchan'}
                        onChange={(e) => setSeoForm({ ...seoForm, twitter_handle: e.target.value })}
                        className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white font-mono outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Social Share Description (Defaults to Meta Description)</label>
                  <textarea
                    rows={2}
                    value={seoForm.og_description || ''}
                    onChange={(e) => setSeoForm({ ...seoForm, og_description: e.target.value })}
                    placeholder={seoForm.meta_description || ''}
                    className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">OG / Social Share Image (Recommended 1200×630)</label>
                  <div className="flex flex-wrap gap-2">
                    <input
                      type="text"
                      value={seoForm.og_image || ''}
                      onChange={(e) => setSeoForm({ ...seoForm, og_image: e.target.value })}
                      placeholder="/images/og-preview.jpg"
                      className="flex-1 min-w-[200px] bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white font-mono outline-none"
                    />
                    <label className="cursor-pointer px-3.5 py-2 bg-white text-[#111214] rounded-lg font-semibold flex items-center gap-1.5 hover:bg-white/90">
                      <Upload className="w-3.5 h-3.5" />
                      <span>{uploadingKey === 'seoOgImage' ? 'Uploading...' : 'Upload'}</span>
                      <input type="file" className="hidden" accept="image/*" onChange={(e) => handleDirectUpload(e, { type: 'seoOgImage' })} />
                    </label>
                    <button
                      type="button"
                      onClick={() => setPickerTarget({ type: 'seoOgImage' })}
                      className="px-3.5 py-2 bg-white/[0.06] border border-white/10 rounded-lg text-white flex items-center gap-1.5 hover:bg-white/[0.12]"
                    >
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span>Library</span>
                    </button>
                  </div>
                </div>

                {/* Live Previews */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-3 border-t border-white/[0.07]">
                  <div className="bg-[#111214] border border-white/10 rounded-xl p-4 space-y-1.5">
                    <div className="font-mono text-[9px] uppercase text-amber-400">Google Search Preview</div>
                    <div className="text-[11px] text-emerald-400 truncate">
                      {seoForm.canonical_url || `https://happinesssamurai.com${currentStudio.route}`}
                    </div>
                    <div className="text-sm font-medium text-blue-400 truncate">
                      {seoForm.meta_title || `${currentStudio.label} — HQX Global`}
                    </div>
                    <div className="text-[11px] text-white/60 line-clamp-2 leading-relaxed">
                      {seoForm.meta_description || currentStudio.description}
                    </div>
                  </div>

                  <div className="bg-[#111214] border border-white/10 rounded-xl overflow-hidden flex items-stretch">
                    {seoForm.og_image && (
                      <img src={seoForm.og_image} alt="OG Preview" className="w-28 object-cover shrink-0 border-r border-white/10" />
                    )}
                    <div className="p-3 min-w-0 flex flex-col justify-center">
                      <div className="font-mono text-[9px] uppercase text-white/40 mb-1">Social Share Card</div>
                      <div className="text-xs font-semibold text-white truncate">
                        {seoForm.og_title || seoForm.meta_title || currentStudio.label}
                      </div>
                      <div className="text-[11px] text-white/55 line-clamp-2 mt-0.5">
                        {seoForm.og_description || seoForm.meta_description || currentStudio.description}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
      </div>

      <MediaPickerModal
        isOpen={Boolean(pickerTarget)}
        onClose={() => setPickerTarget(null)}
        onSelect={(url) => {
          if (!pickerTarget) return;
          if (pickerTarget.type === 'hero') {
            setHeroForm((prev) => ({ ...prev, media_url: url }));
          } else if (pickerTarget.type === 'bookCover') {
            updateBook(pickerTarget.bookId, { cover: url });
          } else if (pickerTarget.type === 'facultyImage') {
            updateFaculty(pickerTarget.memberId, { image: url });
          } else if (pickerTarget.type === 'seoOgImage') {
            setSeoForm((prev) => ({ ...prev, og_image: url }));
          } else if (pickerTarget.type === 'sectionItem') {
            updateSectionItem(pickerTarget.key, pickerTarget.itemIdx, 'image', url);
          } else {
            updateSectionField(pickerTarget.key, 'image_url', url);
          }
        }}
      />

      {/* Icon Library Modal Box (auto-closes on selection) */}
      {iconPickerTarget && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIconPickerTarget(null)}
        >
          <div
            className="w-full max-w-xl bg-[#18191D] border border-white/15 rounded-2xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-white/[0.08] flex items-center justify-between gap-3">
              <div>
                <h4 className="text-sm font-semibold text-white">
                  {iconPickerTarget.mode === 'benefit'
                    ? 'HQX Isometric Icon Library'
                    : iconPickerTarget.mode === 'happyu3d'
                    ? '3D Vector Icon Library'
                    : 'Icon Library'}
                </h4>
                <p className="text-[11px] text-white/45">Click an icon to apply it and close</p>
              </div>
              <button
                type="button"
                onClick={() => setIconPickerTarget(null)}
                className="p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {iconPickerTarget.mode === 'lucide' && (
              <div className="px-5 pt-3">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={iconSearch}
                    onChange={(e) => setIconSearch(e.target.value)}
                    placeholder="Search icons..."
                    autoFocus
                    className="w-full bg-[#111214] border border-white/10 rounded-lg pl-8 pr-3 py-2 text-xs text-white outline-none focus:border-amber-400/50"
                  />
                </div>
              </div>
            )}

            <div className="p-5 max-h-[60vh] overflow-y-auto">
              {iconPickerTarget.mode === 'happyu3d' ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {HAPPYU_3D_VECTOR_OPTIONS.map((opt) => {
                    const isSelected = iconPickerTarget.currentKey === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => {
                          updateSectionItem(iconPickerTarget.key, iconPickerTarget.itemIdx, 'iconKey', opt.key);
                          setIconPickerTarget(null);
                        }}
                        className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-all bg-[#0A0A0A] ${
                          isSelected
                            ? 'border-amber-400 ring-2 ring-amber-400/70'
                            : 'border-white/15 hover:border-white/40 hover:scale-[1.02]'
                        }`}
                      >
                        <div className="w-16 h-16 flex items-center justify-center overflow-hidden">
                          <div className="scale-[0.38] origin-center pointer-events-none">
                            <SculptedArtwork index={opt.index} active={true} />
                          </div>
                        </div>
                        <span className="text-[11px] font-semibold text-white text-center">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              ) : iconPickerTarget.mode === 'benefit' ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {BENEFIT_ICON_OPTIONS.map((opt) => {
                    const isSelected = iconPickerTarget.currentKey === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => {
                          updateSectionItem(iconPickerTarget.key, iconPickerTarget.itemIdx, 'iconKey', opt.key);
                          setIconPickerTarget(null);
                        }}
                        className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                          isSelected
                            ? 'bg-white border-amber-400 ring-2 ring-amber-400/70'
                            : 'bg-white/95 border-white/20 hover:scale-[1.02]'
                        }`}
                      >
                        {renderBenefitIllustration(opt.key, 'w-16 h-14')}
                        <span className="text-[11px] font-semibold text-[#111214] text-center">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
                  {LUCIDE_ICON_LIBRARY.filter(
                    (opt) =>
                      !iconSearch.trim() ||
                      opt.label.toLowerCase().includes(iconSearch.toLowerCase()) ||
                      opt.key.toLowerCase().includes(iconSearch.toLowerCase())
                  ).map((opt) => {
                    const OptIcon = opt.Icon;
                    const isSelected = iconPickerTarget.currentKey === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => {
                          updateSectionItem(iconPickerTarget.key, iconPickerTarget.itemIdx, 'iconKey', opt.key);
                          setIconPickerTarget(null);
                        }}
                        className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                          isSelected
                            ? 'bg-amber-400 text-[#111214] border-amber-300 font-semibold'
                            : 'bg-[#111214] text-white/80 border-white/10 hover:border-amber-400/50 hover:text-white'
                        }`}
                      >
                        <OptIcon className="w-5 h-5 stroke-[1.6]" />
                        <span className="text-[10px] truncate w-full text-center">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Floating Save Button (persists bottom-right throughout the Admin Page Studio) */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
        {savedBanner && (
          <span className="text-xs font-mono text-emerald-300 bg-[#18191D]/95 backdrop-blur-md border border-emerald-500/30 px-3.5 py-2 rounded-full flex items-center gap-1.5 shadow-xl">
            <CheckCircle2 className="w-3.5 h-3.5" /> {savedBanner}
          </span>
        )}
        <button
          type="button"
          onClick={handleSavePage}
          disabled={saving}
          className="bg-white text-[#111214] text-xs font-semibold px-5 py-3 rounded-full hover:bg-hq-yellow transition-all flex items-center gap-2 shadow-[0_12px_35px_rgba(0,0,0,0.65)] border border-white/20"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? 'Saving Page...' : 'Save Page Changes'}</span>
        </button>
      </div>
    </div>
  );
}
