import React, { useState, useEffect } from 'react';
import { Save, CheckCircle2, Image as ImageIcon, Layout } from 'lucide-react';
import { useData, INITIAL_PAGE_HEROES } from '../../context/DataContext';
import { MediaPickerModal } from './MediaLibraryPanel';

export default function HeroManagerPanel() {
  const { pageHeroes, savePageHero } = useData();
  const slugs = Object.keys({ ...INITIAL_PAGE_HEROES, ...pageHeroes });
  const [selectedSlug, setSelectedSlug] = useState(slugs[0] || 'home');
  const [form, setForm] = useState(() => pageHeroes[selectedSlug] || INITIAL_PAGE_HEROES[selectedSlug] || {});
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showMediaPicker, setShowMediaPicker] = useState(false);

  useEffect(() => {
    setForm(pageHeroes[selectedSlug] || INITIAL_PAGE_HEROES[selectedSlug] || { page_slug: selectedSlug });
  }, [selectedSlug, pageHeroes]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await savePageHero({ ...form, page_slug: selectedSlug });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      alert(err.message || 'Failed to save hero section');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">Hero Section Manager</h2>
        <p className="text-xs text-white/50 mt-1">
          Customize hero headlines, highlights, CTA buttons, and background images/videos for every page.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Page Selector */}
        <div className="lg:col-span-4 bg-[#18191D] border border-white/[0.08] rounded-xl p-3 space-y-1 h-fit">
          <div className="text-[10px] font-mono uppercase text-white/40 px-2.5 py-2 border-b border-white/[0.06]">
            Select Page Hero ({slugs.length})
          </div>
          {slugs.map((slug) => {
            const hero = pageHeroes[slug] || INITIAL_PAGE_HEROES[slug];
            const active = selectedSlug === slug;
            return (
              <button
                key={slug}
                type="button"
                onClick={() => setSelectedSlug(slug)}
                className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between transition-colors ${
                  active ? 'bg-white/[0.1] text-white font-medium' : 'hover:bg-white/[0.04] text-white/60'
                }`}
              >
                <span className="flex items-center gap-2 truncate">
                  <Layout className="w-3.5 h-3.5 shrink-0 text-white/45" />
                  <span className="truncate">{hero?.page_label || slug}</span>
                </span>
                <span className="text-[10px] font-mono text-white/35">/{slug === 'home' ? '' : slug}</span>
              </button>
            );
          })}
        </div>

        {/* Hero Editor Form */}
        <form onSubmit={handleSave} className="lg:col-span-8 bg-[#18191D] border border-white/[0.08] rounded-xl p-6 space-y-4 text-xs">
          <div className="flex items-center justify-between pb-3 border-b border-white/[0.07]">
            <div>
              <span className="text-[10px] font-mono uppercase text-white/40">Editing Page Hero</span>
              <h3 className="text-base font-semibold text-white">{form.page_label || selectedSlug}</h3>
            </div>
            {saved && (
              <span className="text-xs font-mono text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-3 py-1 rounded-full flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Saved
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Eyebrow / Tagline</label>
              <input
                type="text"
                value={form.eyebrow || ''}
                onChange={(e) => setForm({ ...form, eyebrow: e.target.value })}
                className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30"
              />
            </div>
            <div>
              <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Media Type</label>
              <select
                value={form.media_type || 'image'}
                onChange={(e) => setForm({ ...form, media_type: e.target.value })}
                className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30"
              >
                <option value="image">Image</option>
                <option value="video">Video (MP4)</option>
                <option value="canvas">Interactive 3D Canvas</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Main Title *</label>
              <input
                type="text"
                required
                value={form.title || ''}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30 font-medium"
              />
            </div>
            <div>
              <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Highlighted Accent Text</label>
              <input
                type="text"
                value={form.highlight || ''}
                onChange={(e) => setForm({ ...form, highlight: e.target.value })}
                className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Hero Subtitle / Description</label>
            <textarea
              rows={3}
              value={form.subtitle || ''}
              onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
              className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Primary CTA Label</label>
              <input
                type="text"
                value={form.cta_primary_label || ''}
                onChange={(e) => setForm({ ...form, cta_primary_label: e.target.value })}
                className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30"
              />
            </div>
            <div>
              <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Primary CTA Link</label>
              <input
                type="text"
                value={form.cta_primary_link || ''}
                onChange={(e) => setForm({ ...form, cta_primary_link: e.target.value })}
                className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30 font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Secondary CTA Label</label>
              <input
                type="text"
                value={form.cta_secondary_label || ''}
                onChange={(e) => setForm({ ...form, cta_secondary_label: e.target.value })}
                className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30"
              />
            </div>
            <div>
              <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Secondary CTA Link</label>
              <input
                type="text"
                value={form.cta_secondary_link || ''}
                onChange={(e) => setForm({ ...form, cta_secondary_link: e.target.value })}
                className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30 font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Hero Background / Cutout Media URL</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={form.media_url || ''}
                onChange={(e) => setForm({ ...form, media_url: e.target.value })}
                placeholder="/images/... or /uploads/..."
                className="flex-1 bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30 font-mono"
              />
              <button
                type="button"
                onClick={() => setShowMediaPicker(true)}
                className="px-4 py-2 bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 rounded-lg text-white text-xs font-medium flex items-center gap-1.5 transition-colors"
              >
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Media Library</span>
              </button>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="bg-white text-[#111214] font-semibold text-xs px-5 py-2.5 rounded-lg hover:bg-white/90 transition-colors flex items-center gap-2"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{saving ? 'Saving...' : 'Save Hero Section'}</span>
            </button>
          </div>
        </form>
      </div>

      <MediaPickerModal
        isOpen={showMediaPicker}
        onClose={() => setShowMediaPicker(false)}
        onSelect={(url) => setForm((prev) => ({ ...prev, media_url: url }))}
      />
    </div>
  );
}
