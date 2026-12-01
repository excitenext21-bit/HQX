import React, { useState } from 'react';
import { Plus, Trash2, Save, Eye, EyeOff, Image as ImageIcon, CheckCircle2, Database } from 'lucide-react';
import { useData, INITIAL_PAGE_HEROES } from '../../context/DataContext';
import { MediaPickerModal } from './MediaLibraryPanel';

export default function PageContentsPanel() {
  const { pageContents, savePageContent, deletePageContent, syncAllSectionsToApi, apiConnected } = useData();
  const pageOptions = Object.keys(INITIAL_PAGE_HEROES);
  const [filterSlug, setFilterSlug] = useState('all');
  const [editing, setEditing] = useState(null);
  const [showMediaPicker, setShowMediaPicker] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');
  const [syncing, setSyncing] = useState(false);

  const filtered = filterSlug === 'all'
    ? pageContents
    : pageContents.filter((c) => c.page_slug === filterSlug);

  const startNew = () => {
    setEditing({
      page_slug: filterSlug === 'all' ? 'home' : filterSlug,
      section_key: '',
      section_label: '',
      title: '',
      subtitle: '',
      body_text: '',
      image_url: '',
      cta_label: '',
      cta_link: '',
      sort_order: pageContents.length + 1,
      is_visible: true
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      await savePageContent(editing);
      setEditing(null);
      setSavedMsg('Section content saved!');
      setTimeout(() => setSavedMsg(''), 3000);
    } catch (err) {
      alert(err.message || 'Failed to save section');
    }
  };

  const handleSyncAll = async () => {
    setSyncing(true);
    try {
      await syncAllSectionsToApi();
      setSavedMsg('All 15 pages synced to MySQL!');
      setTimeout(() => setSavedMsg(''), 4000);
    } catch (err) {
      alert(err.message || 'Failed to sync to MySQL');
    } finally {
      setSyncing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">Page Contents &amp; Images Manager</h2>
          <p className="text-xs text-white/50 mt-1">
            Edit individual page sections, images, headlines, copy, CTAs, and visibility matching the live frontend.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {savedMsg && (
            <span className="text-xs font-mono text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-3 py-1.5 rounded-full flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> {savedMsg}
            </span>
          )}
          {apiConnected && (
            <button
              type="button"
              onClick={handleSyncAll}
              disabled={syncing}
              className="bg-[#18191D] border border-white/15 text-white text-xs font-medium px-3.5 py-2 rounded-lg hover:bg-white/[0.08] transition-colors flex items-center gap-1.5"
            >
              <Database className="w-3.5 h-3.5 text-emerald-400" />
              <span>{syncing ? 'Syncing...' : 'Sync All to MySQL'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={startNew}
            className="bg-white text-[#111214] text-xs font-semibold px-4 py-2 rounded-lg hover:bg-white/90 transition-colors flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add Section</span>
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setFilterSlug('all')}
          className={`px-3 py-1.5 rounded-lg text-[11px] font-mono transition-colors ${
            filterSlug === 'all' ? 'bg-white text-[#111214] font-semibold' : 'bg-[#18191D] border border-white/[0.08] text-white/60 hover:text-white'
          }`}
        >
          All Pages ({pageContents.length})
        </button>
        {pageOptions.map((slug) => (
          <button
            key={slug}
            type="button"
            onClick={() => setFilterSlug(slug)}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-mono transition-colors ${
              filterSlug === slug ? 'bg-white text-[#111214] font-semibold' : 'bg-[#18191D] border border-white/[0.08] text-white/60 hover:text-white'
            }`}
          >
            {slug}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((sec) => (
          <div key={`${sec.page_slug}-${sec.section_key}`} className="bg-[#18191D] border border-white/[0.08] rounded-xl overflow-hidden flex flex-col justify-between">
            {sec.image_url && (
              <div className="h-40 bg-[#0B0C0E] border-b border-white/[0.07] overflow-hidden relative">
                <img
                  src={sec.image_url}
                  alt={sec.title || sec.section_label}
                  className="w-full h-full object-cover object-center"
                />
                <span className="absolute bottom-2 left-2 text-[10px] font-mono bg-black/75 text-white/80 px-2 py-0.5 rounded">
                  {sec.image_url}
                </span>
              </div>
            )}

            <div className="p-5 space-y-2 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono bg-white/[0.06] text-white/75 px-2.5 py-0.5 rounded">
                  /{sec.page_slug} • {sec.section_key}
                </span>
                <button
                  type="button"
                  onClick={() => savePageContent({ ...sec, is_visible: !sec.is_visible })}
                  className={`text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full flex items-center gap-1 font-semibold border ${
                    sec.is_visible !== false
                      ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'
                      : 'bg-red-500/10 text-red-300 border-red-500/25'
                  }`}
                >
                  {sec.is_visible !== false ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                  {sec.is_visible !== false ? 'Visible' : 'Hidden'}
                </button>
              </div>
              <h3 className="text-sm font-semibold text-white">{sec.title || sec.section_label}</h3>
              {sec.subtitle && <div className="text-xs text-amber-300/90">{sec.subtitle}</div>}
              <p className="text-xs text-white/65 line-clamp-3">{sec.body_text}</p>
              {sec.cta_label && (
                <div className="text-[10px] font-mono text-white/45 pt-1">
                  CTA: <span className="text-white/80">{sec.cta_label}</span> → {sec.cta_link || '#'}
                </div>
              )}
            </div>

            <div className="px-5 py-3 border-t border-white/[0.07] flex items-center justify-between bg-[#141518]">
              <button
                type="button"
                onClick={() => setEditing(sec)}
                className="text-xs font-medium text-white/85 hover:text-white"
              >
                Edit Content &amp; Image →
              </button>
              <button
                type="button"
                onClick={() => {
                  if (window.confirm(`Delete section "${sec.section_key}"?`)) {
                    deletePageContent(sec.id, sec.page_slug, sec.section_key);
                  }
                }}
                className="p-1.5 text-red-400 hover:bg-red-500/10 rounded-lg"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setEditing(null)}>
          <div className="bg-[#18191D] border border-white/15 text-white max-w-2xl w-full rounded-2xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-semibold mb-4">
              {editing.id ? 'Edit Page Section' : 'Create Page Section'}
            </h3>
            <form onSubmit={handleSave} className="space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-[10px] uppercase text-white/50 mb-1">Page Slug *</label>
                  <select
                    value={editing.page_slug}
                    onChange={(e) => setEditing({ ...editing, page_slug: e.target.value })}
                    className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white"
                  >
                    {pageOptions.map((p) => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase text-white/50 mb-1">Section Key *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. nsg_showcase"
                    value={editing.section_key}
                    onChange={(e) => setEditing({ ...editing, section_key: e.target.value })}
                    className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-[10px] uppercase text-white/50 mb-1">Title</label>
                  <input
                    type="text"
                    value={editing.title || ''}
                    onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                    className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase text-white/50 mb-1">Subtitle</label>
                  <input
                    type="text"
                    value={editing.subtitle || ''}
                    onChange={(e) => setEditing({ ...editing, subtitle: e.target.value })}
                    className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase text-white/50 mb-1">Body Text</label>
                <textarea
                  rows={4}
                  value={editing.body_text || ''}
                  onChange={(e) => setEditing({ ...editing, body_text: e.target.value })}
                  className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase text-white/50 mb-1">Section Image URL</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={editing.image_url || ''}
                    onChange={(e) => setEditing({ ...editing, image_url: e.target.value })}
                    className="flex-1 bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => setShowMediaPicker(true)}
                    className="px-3 py-2 bg-white/[0.06] border border-white/10 rounded-lg font-mono text-[11px] flex items-center gap-1 hover:bg-white/[0.12]"
                  >
                    <ImageIcon className="w-3.5 h-3.5" /> Pick
                  </button>
                </div>
                {editing.image_url && (
                  <img src={editing.image_url} alt="Preview" className="mt-2 h-24 rounded-lg object-cover border border-white/10" />
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-[10px] uppercase text-white/50 mb-1">CTA Label</label>
                  <input
                    type="text"
                    value={editing.cta_label || ''}
                    onChange={(e) => setEditing({ ...editing, cta_label: e.target.value })}
                    className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase text-white/50 mb-1">CTA Link</label>
                  <input
                    type="text"
                    value={editing.cta_link || ''}
                    onChange={(e) => setEditing({ ...editing, cta_link: e.target.value })}
                    className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white font-mono"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                <button type="button" onClick={() => setEditing(null)} className="px-4 py-2 border border-white/15 rounded-lg text-white/70 hover:text-white">Cancel</button>
                <button type="submit" className="px-5 py-2 bg-white text-[#111214] rounded-lg font-semibold flex items-center gap-1.5">
                  <Save className="w-3.5 h-3.5" /> Save Section
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <MediaPickerModal
        isOpen={showMediaPicker}
        onClose={() => setShowMediaPicker(false)}
        onSelect={(url) => setEditing((prev) => (prev ? { ...prev, image_url: url } : prev))}
      />
    </div>
  );
}
