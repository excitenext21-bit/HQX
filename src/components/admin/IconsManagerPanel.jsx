import React, { useState } from 'react';
import * as LucideIcons from 'lucide-react';
import { Plus, Trash2, Save, Image as ImageIcon, CheckCircle2 } from 'lucide-react';
import { useData, INITIAL_PAGE_HEROES } from '../../context/DataContext';
import { MediaPickerModal } from './MediaLibraryPanel';

const CURATED_ICONS = [
  'Sparkles', 'ShieldCheck', 'Compass', 'Heart', 'Brain', 'Zap', 'Target', 'Award',
  'Users', 'Globe', 'Phone', 'Mail', 'MapPin', 'Calendar', 'BookOpen', 'Radio',
  'Sun', 'Moon', 'Flame', 'Activity', 'TrendingUp', 'Layers', 'Star', 'Crown',
  'Briefcase', 'Lightbulb', 'Smile', 'Clock', 'CheckCircle2', 'ArrowUpRight'
];

export default function IconsManagerPanel() {
  const { pageIcons, savePageIcon, deletePageIcon } = useData();
  const pageOptions = Object.keys(INITIAL_PAGE_HEROES);
  const [filterSlug, setFilterSlug] = useState('all');
  const [editing, setEditing] = useState(null);
  const [showMediaPicker, setShowMediaPicker] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');

  const filtered = filterSlug === 'all'
    ? pageIcons
    : pageIcons.filter((i) => i.page_slug === filterSlug);

  const startNew = () => {
    setEditing({
      page_slug: filterSlug === 'all' ? 'home' : filterSlug,
      item_key: '',
      label: '',
      icon_type: 'lucide',
      icon_value: 'Sparkles',
      color: '#FFCC00'
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      await savePageIcon(editing);
      setEditing(null);
      setSavedMsg('Icon updated!');
      setTimeout(() => setSavedMsg(''), 3000);
    } catch (err) {
      alert(err.message || 'Failed to save icon');
    }
  };

  const renderPreview = (ico) => {
    if (ico.icon_type === 'image' && ico.icon_value) {
      return <img src={ico.icon_value} alt={ico.label} className="w-5 h-5 object-contain" />;
    }
    if (ico.icon_type === 'svg' && ico.icon_value) {
      return <span className="w-5 h-5 inline-flex items-center justify-center" style={{ color: ico.color }} dangerouslySetInnerHTML={{ __html: ico.icon_value }} />;
    }
    const Comp = LucideIcons[ico.icon_value] || LucideIcons.Sparkles;
    return <Comp className="w-5 h-5" style={{ color: ico.color || '#FFCC00' }} />;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">Page Icons Manager</h2>
          <p className="text-xs text-white/50 mt-1">
            Configure Lucide icons, custom SVG markup, or uploaded icon images for all pages.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {savedMsg && (
            <span className="text-xs font-mono text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-3 py-1.5 rounded-full flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> {savedMsg}
            </span>
          )}
          <button
            type="button"
            onClick={startNew}
            className="bg-white text-[#111214] text-xs font-semibold px-4 py-2 rounded-lg hover:bg-white/90 transition-colors flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add / Map Icon</span>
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
          All Pages ({pageIcons.length})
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((ico) => (
          <div key={`${ico.page_slug}-${ico.item_key}`} className="bg-[#18191D] border border-white/[0.08] rounded-xl p-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-lg bg-[#111214] border border-white/10 flex items-center justify-center shrink-0">
                {renderPreview(ico)}
              </div>
              <div className="min-w-0">
                <div className="text-sm font-medium text-white truncate">{ico.label || ico.item_key}</div>
                <div className="text-[10px] font-mono text-white/45 truncate">
                  /{ico.page_slug} • {ico.item_key} ({ico.icon_type})
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => setEditing(ico)}
                className="px-2.5 py-1.5 text-[11px] font-mono bg-white/[0.06] text-white/80 rounded-lg hover:bg-white hover:text-[#111214] transition-colors"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => {
                  if (window.confirm(`Remove icon mapping "${ico.item_key}"?`)) {
                    deletePageIcon(ico.id, ico.page_slug, ico.item_key);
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
          <div className="bg-[#18191D] border border-white/15 text-white max-w-xl w-full rounded-2xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-semibold mb-4">Configure Page Icon</h3>
            <form onSubmit={handleSave} className="space-y-4 text-xs">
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
                  <label className="block font-mono text-[10px] uppercase text-white/50 mb-1">Item Key *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. phone, email, ikigai"
                    value={editing.item_key}
                    onChange={(e) => setEditing({ ...editing, item_key: e.target.value })}
                    className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-[10px] uppercase text-white/50 mb-1">Display Label</label>
                  <input
                    type="text"
                    value={editing.label || ''}
                    onChange={(e) => setEditing({ ...editing, label: e.target.value })}
                    className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase text-white/50 mb-1">Icon Source Type</label>
                  <select
                    value={editing.icon_type}
                    onChange={(e) => setEditing({ ...editing, icon_type: e.target.value })}
                    className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white"
                  >
                    <option value="lucide">Lucide Icon</option>
                    <option value="svg">Custom SVG Code</option>
                    <option value="image">Image / Logo URL</option>
                  </select>
                </div>
              </div>

              {editing.icon_type === 'lucide' && (
                <div>
                  <label className="block font-mono text-[10px] uppercase text-white/50 mb-2">Pick Lucide Icon</label>
                  <div className="grid grid-cols-6 sm:grid-cols-10 gap-2 p-3 bg-[#111214] rounded-xl border border-white/10 max-h-44 overflow-y-auto">
                    {CURATED_ICONS.map((name) => {
                      const Comp = LucideIcons[name];
                      const active = editing.icon_value === name;
                      return (
                        <button
                          key={name}
                          type="button"
                          onClick={() => setEditing({ ...editing, icon_value: name })}
                          title={name}
                          className={`p-2 rounded-lg flex items-center justify-center transition-colors ${
                            active ? 'bg-white text-[#111214]' : 'bg-white/[0.04] hover:bg-white/10 text-white/75'
                          }`}
                        >
                          <Comp className="w-4 h-4" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {editing.icon_type === 'svg' && (
                <div>
                  <label className="block font-mono text-[10px] uppercase text-white/50 mb-1">Inline SVG Markup</label>
                  <textarea
                    rows={4}
                    placeholder="<svg viewBox='0 0 24 24' ...>...</svg>"
                    value={editing.icon_value}
                    onChange={(e) => setEditing({ ...editing, icon_value: e.target.value })}
                    className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white font-mono"
                  />
                </div>
              )}

              {editing.icon_type === 'image' && (
                <div>
                  <label className="block font-mono text-[10px] uppercase text-white/50 mb-1">Icon Image / SVG URL</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={editing.icon_value}
                      onChange={(e) => setEditing({ ...editing, icon_value: e.target.value })}
                      className="flex-1 bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white font-mono"
                    />
                    <button
                      type="button"
                      onClick={() => setShowMediaPicker(true)}
                      className="px-3 py-2 bg-white/[0.06] border border-white/10 rounded-lg font-mono text-[11px] flex items-center gap-1"
                    >
                      <ImageIcon className="w-3.5 h-3.5" /> Pick
                    </button>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-4">
                <div>
                  <label className="block font-mono text-[10px] uppercase text-white/50 mb-1">Icon Color</label>
                  <input
                    type="color"
                    value={editing.color || '#FFCC00'}
                    onChange={(e) => setEditing({ ...editing, color: e.target.value })}
                    className="w-16 h-9 bg-[#111214] border border-white/10 rounded cursor-pointer"
                  />
                </div>
                <div className="flex items-center gap-2 pt-4">
                  <span className="text-[10px] font-mono uppercase text-white/45">Preview:</span>
                  <div className="w-10 h-10 rounded-lg bg-[#111214] border border-white/10 flex items-center justify-center">
                    {renderPreview(editing)}
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                <button type="button" onClick={() => setEditing(null)} className="px-4 py-2 border border-white/15 rounded-lg text-white/70 hover:text-white">Cancel</button>
                <button type="submit" className="px-5 py-2 bg-white text-[#111214] rounded-lg font-semibold flex items-center gap-1.5">
                  <Save className="w-3.5 h-3.5" /> Save Icon
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <MediaPickerModal
        isOpen={showMediaPicker}
        onClose={() => setShowMediaPicker(false)}
        onSelect={(url) => setEditing((prev) => (prev ? { ...prev, icon_value: url } : prev))}
      />
    </div>
  );
}
