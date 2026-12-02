import React, { useState, useEffect } from 'react';
import { Save, Upload, Image as ImageIcon, Plus, Trash2, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { MediaPickerModal } from './MediaLibraryPanel';

export default function GlobalBannersPanel() {
  const { getPageSection, savePageContent, uploadMedia, apiConnected } = useData();
  const marqueeSec = getPageSection('global', 'partners_marquee');
  const subscribeSec = getPageSection('global', 'subscribe_banner');

  const [marqueeForm, setMarqueeForm] = useState({
    title: 'Trusted by Over 40+ Industry Titans',
    subtitle: 'Active across 16 Indian States & 9 Global Nations',
    is_visible: true,
    items: []
  });

  const [subscribeForm, setSubscribeForm] = useState({
    title: 'Subscribe on your favourite Platform',
    body_text: 'Tune into fortnightly executive dialogues on eudaimonic leadership, resilience, and purposeful living hosted by Manny Anchan.',
    image_url: '/images/podcast-mic-bg.jpg',
    is_visible: true,
    items: []
  });

  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [showMediaPicker, setShowMediaPicker] = useState(false);

  useEffect(() => {
    if (marqueeSec) {
      setMarqueeForm({
        title: marqueeSec.title || 'Trusted by Over 40+ Industry Titans',
        subtitle: marqueeSec.subtitle || 'Active across 16 Indian States & 9 Global Nations',
        is_visible: marqueeSec.is_visible !== false,
        items: marqueeSec.extra_json?.items || []
      });
    }
    if (subscribeSec) {
      setSubscribeForm({
        title: subscribeSec.title || 'Subscribe on your favourite Platform',
        body_text: subscribeSec.body_text || '',
        image_url: subscribeSec.image_url || '/images/podcast-mic-bg.jpg',
        is_visible: subscribeSec.is_visible !== false,
        items: subscribeSec.extra_json?.items || []
      });
    }
  }, [marqueeSec, subscribeSec]);

  const handleMicUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!apiConnected) {
      alert('Connect Hostinger MySQL + PHP API first to upload files.');
      return;
    }
    setUploading(true);
    try {
      const item = await uploadMedia(file, 'general');
      if (item?.file_url) {
        setSubscribeForm((prev) => ({ ...prev, image_url: item.file_url }));
      }
    } catch (err) {
      alert(err.message || 'Upload failed');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSaveAll = async () => {
    setSaving(true);
    try {
      await savePageContent({
        page_slug: 'global',
        section_key: 'partners_marquee',
        section_label: 'Trusted By Over 40+ Industry Titans Marquee',
        title: marqueeForm.title,
        subtitle: marqueeForm.subtitle,
        body_text: '',
        image_url: '',
        cta_label: '',
        cta_link: '',
        extra_json: { items: marqueeForm.items },
        sort_order: 1,
        is_visible: marqueeForm.is_visible
      });
      await savePageContent({
        page_slug: 'global',
        section_key: 'subscribe_banner',
        section_label: 'Subscribe on your favourite Platform Banner',
        title: subscribeForm.title,
        subtitle: '',
        body_text: subscribeForm.body_text,
        image_url: subscribeForm.image_url,
        cta_label: '',
        cta_link: '',
        extra_json: { items: subscribeForm.items },
        sort_order: 2,
        is_visible: subscribeForm.is_visible
      });
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 3000);
    } catch (err) {
      alert(err.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
            Partners Marquee &amp; Platform Banner
          </h2>
          <p className="text-xs text-white/50 mt-1">
            Manage the global Industry Titans marquee bar and the Subscribe on your favourite Platform banner.
          </p>
        </div>
        <div className="flex items-center gap-3">
          {savedNotice && (
            <span className="bg-emerald-500/10 text-emerald-300 border border-emerald-500/25 px-3 py-1.5 rounded-full text-xs font-mono flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Saved</span>
            </span>
          )}
          <button
            type="button"
            onClick={handleSaveAll}
            disabled={saving}
            className="bg-amber-400 hover:bg-amber-300 text-[#111214] font-semibold text-xs px-5 py-2.5 rounded-lg flex items-center gap-2 transition-colors"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Saving...' : 'Save Changes'}</span>
          </button>
        </div>
      </div>

      {/* 1. Corporate Partners Marquee */}
      <div className="bg-[#18191D] border border-white/[0.08] rounded-xl p-5 space-y-4 text-xs">
        <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/[0.07]">
          <div>
            <h3 className="text-sm font-semibold text-white">1. Trusted By Over 40+ Industry Titans Marquee</h3>
            <p className="text-[11px] text-white/45 mt-0.5">Shown across pages and above the footer platform banner.</p>
          </div>
          <button
            type="button"
            onClick={() => setMarqueeForm((p) => ({ ...p, is_visible: !p.is_visible }))}
            className={`text-[10px] font-mono uppercase px-3 py-1 rounded-full flex items-center gap-1.5 border ${
              marqueeForm.is_visible
                ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'
                : 'bg-red-500/10 text-red-300 border-red-500/25'
            }`}
          >
            {marqueeForm.is_visible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
            <span>{marqueeForm.is_visible ? 'Visible' : 'Hidden'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Left Header Title</label>
            <input
              type="text"
              value={marqueeForm.title}
              onChange={(e) => setMarqueeForm({ ...marqueeForm, title: e.target.value })}
              className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Right Reach Label</label>
            <input
              type="text"
              value={marqueeForm.subtitle}
              onChange={(e) => setMarqueeForm({ ...marqueeForm, subtitle: e.target.value })}
              className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30"
            />
          </div>
        </div>

        <div className="pt-2 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase text-white/55">Partner Brands ({marqueeForm.items.length})</span>
            <button
              type="button"
              onClick={() =>
                setMarqueeForm((p) => ({ ...p, items: [...p.items, { title: 'New Partner' }] }))
              }
              className="px-2.5 py-1 bg-white/[0.08] hover:bg-white/[0.15] text-white rounded-lg text-[11px] font-medium flex items-center gap-1"
            >
              <Plus className="w-3 h-3" />
              <span>Add Brand</span>
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {marqueeForm.items.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 bg-[#111214] border border-white/10 rounded-lg p-2">
                <input
                  type="text"
                  value={item.title || ''}
                  onChange={(e) => {
                    const next = [...marqueeForm.items];
                    next[idx] = { ...next[idx], title: e.target.value };
                    setMarqueeForm({ ...marqueeForm, items: next });
                  }}
                  className="flex-1 bg-transparent text-white outline-none text-xs"
                />
                <button
                  type="button"
                  onClick={() =>
                    setMarqueeForm((p) => ({ ...p, items: p.items.filter((_, i) => i !== idx) }))
                  }
                  className="p-1 text-red-400 hover:bg-red-500/10 rounded"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Subscribe on your favourite Platform Banner */}
      <div className="bg-[#18191D] border border-white/[0.08] rounded-xl p-5 space-y-4 text-xs">
        <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/[0.07]">
          <div>
            <h3 className="text-sm font-semibold text-white">2. Subscribe on your favourite Platform Banner</h3>
            <p className="text-[11px] text-white/45 mt-0.5">Dark banner above the yellow footer with podcast studio mic &amp; platform links.</p>
          </div>
          <button
            type="button"
            onClick={() => setSubscribeForm((p) => ({ ...p, is_visible: !p.is_visible }))}
            className={`text-[10px] font-mono uppercase px-3 py-1 rounded-full flex items-center gap-1.5 border ${
              subscribeForm.is_visible
                ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'
                : 'bg-red-500/10 text-red-300 border-red-500/25'
            }`}
          >
            {subscribeForm.is_visible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
            <span>{subscribeForm.is_visible ? 'Visible' : 'Hidden'}</span>
          </button>
        </div>

        <div>
          <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Banner Heading</label>
          <input
            type="text"
            value={subscribeForm.title}
            onChange={(e) => setSubscribeForm({ ...subscribeForm, title: e.target.value })}
            className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30"
          />
        </div>

        <div>
          <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Banner Subtitle / Description</label>
          <textarea
            rows={2}
            value={subscribeForm.body_text}
            onChange={(e) => setSubscribeForm({ ...subscribeForm, body_text: e.target.value })}
            className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30"
          />
        </div>

        <div>
          <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Left Microphone Background Image</label>
          <div className="flex flex-wrap items-center gap-3">
            <input
              type="text"
              value={subscribeForm.image_url}
              onChange={(e) => setSubscribeForm({ ...subscribeForm, image_url: e.target.value })}
              className="flex-1 min-w-[200px] bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white font-mono outline-none"
            />
            <label className="cursor-pointer px-3.5 py-2 bg-white text-[#111214] rounded-lg font-semibold flex items-center gap-1.5 hover:bg-white/90">
              <Upload className="w-3.5 h-3.5" />
              <span>{uploading ? 'Uploading...' : 'Upload'}</span>
              <input type="file" className="hidden" accept="image/*,.svg" onChange={handleMicUpload} />
            </label>
            <button
              type="button"
              onClick={() => setShowMediaPicker(true)}
              className="px-3.5 py-2 bg-white/[0.06] border border-white/10 rounded-lg text-white flex items-center gap-1.5 hover:bg-white/[0.12]"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Library</span>
            </button>
          </div>
          {subscribeForm.image_url && (
            <img src={subscribeForm.image_url} alt="Podcast Mic" className="mt-3 h-24 rounded-lg object-cover border border-white/10" />
          )}
        </div>

        <div className="pt-2 space-y-2.5">
          <span className="font-mono text-[10px] uppercase text-white/55 block">Platform Links ({subscribeForm.items.length})</span>
          <div className="space-y-2">
            {subscribeForm.items.map((item, idx) => (
              <div key={idx} className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 bg-[#111214] border border-white/10 rounded-lg p-2.5">
                <input
                  type="text"
                  value={item.title || ''}
                  onChange={(e) => {
                    const next = [...subscribeForm.items];
                    next[idx] = { ...next[idx], title: e.target.value };
                    setSubscribeForm({ ...subscribeForm, items: next });
                  }}
                  placeholder="Platform Name"
                  className="bg-[#18191D] border border-white/10 rounded-lg p-2 text-white font-medium outline-none"
                />
                <input
                  type="text"
                  value={item.href || ''}
                  onChange={(e) => {
                    const next = [...subscribeForm.items];
                    next[idx] = { ...next[idx], href: e.target.value };
                    setSubscribeForm({ ...subscribeForm, items: next });
                  }}
                  placeholder="https://..."
                  className="sm:col-span-2 bg-[#18191D] border border-white/10 rounded-lg p-2 text-amber-300 font-mono text-[11px] outline-none"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <MediaPickerModal
        isOpen={showMediaPicker}
        onClose={() => setShowMediaPicker(false)}
        onSelect={(url) => setSubscribeForm((prev) => ({ ...prev, image_url: url }))}
      />
    </div>
  );
}
