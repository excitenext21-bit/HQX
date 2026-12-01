import React, { useState, useEffect } from 'react';
import { Save, CheckCircle2, Phone, Mail, MapPin, Share2, Globe } from 'lucide-react';
import { useData } from '../../context/DataContext';

export default function ContactSocialPanel() {
  const { siteSettings, saveSiteSettings } = useData();
  const [form, setForm] = useState(siteSettings);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm(siteSettings);
  }, [siteSettings]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveSiteSettings(form);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      alert(err.message || 'Failed to save contact & social settings');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">Contact Details &amp; Social Media</h2>
          <p className="text-xs text-white/50 mt-1">
            Update phone numbers, email, office address, and social links globally across Footer, Connect Drawer, and Contact page.
          </p>
        </div>
        {saved && (
          <span className="text-xs font-mono text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-3 py-1.5 rounded-full flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> Saved Globally
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-5 text-xs">
        <div className="bg-[#18191D] border border-white/[0.08] rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-white/[0.07] font-semibold text-sm text-white">
            <Phone className="w-4 h-4 text-white/50" />
            <span>Direct Contact Details</span>
          </div>

          <div>
            <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Direct Phone Number</label>
            <input
              type="text"
              value={form.contact_phone || ''}
              onChange={(e) => setForm({ ...form, contact_phone: e.target.value })}
              className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30"
            />
          </div>

          <div>
            <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Executive Contact Email</label>
            <div className="flex items-center bg-[#111214] border border-white/10 rounded-lg px-2.5 focus-within:border-white/30">
              <Mail className="w-3.5 h-3.5 text-white/40 mr-2" />
              <input
                type="email"
                value={form.contact_email || ''}
                onChange={(e) => setForm({ ...form, contact_email: e.target.value })}
                className="w-full bg-transparent py-2.5 text-white outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">WhatsApp Number (with country code)</label>
            <input
              type="text"
              value={form.whatsapp_number || ''}
              onChange={(e) => setForm({ ...form, whatsapp_number: e.target.value })}
              className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30 font-mono"
            />
          </div>

          <div>
            <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Office / Headquarters Location</label>
            <div className="flex items-center bg-[#111214] border border-white/10 rounded-lg px-2.5 focus-within:border-white/30">
              <MapPin className="w-3.5 h-3.5 text-white/40 mr-2" />
              <input
                type="text"
                value={form.office_address || ''}
                onChange={(e) => setForm({ ...form, office_address: e.target.value })}
                className="w-full bg-transparent py-2.5 text-white outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Primary Website URL</label>
            <div className="flex items-center bg-[#111214] border border-white/10 rounded-lg px-2.5 focus-within:border-white/30">
              <Globe className="w-3.5 h-3.5 text-white/40 mr-2" />
              <input
                type="url"
                value={form.website_url || ''}
                onChange={(e) => setForm({ ...form, website_url: e.target.value })}
                className="w-full bg-transparent py-2.5 text-white outline-none font-mono"
              />
            </div>
          </div>
        </div>

        <div className="bg-[#18191D] border border-white/[0.08] rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-white/[0.07] font-semibold text-sm text-white">
            <Share2 className="w-4 h-4 text-white/50" />
            <span>Social Media Channels &amp; Footer</span>
          </div>

          {[
            { key: 'social_x', label: 'X (Twitter) URL' },
            { key: 'social_linkedin', label: 'LinkedIn URL' },
            { key: 'social_youtube', label: 'YouTube Channel URL' },
            { key: 'social_instagram', label: 'Instagram URL' },
            { key: 'social_spotify', label: 'Spotify Podcast URL' },
          ].map((item) => (
            <div key={item.key}>
              <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">{item.label}</label>
              <input
                type="url"
                value={form[item.key] || ''}
                onChange={(e) => setForm({ ...form, [item.key]: e.target.value })}
                className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30 font-mono"
              />
            </div>
          ))}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-white/[0.07]">
            <div>
              <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Footer Tagline</label>
              <input
                type="text"
                value={form.footer_quote || ''}
                onChange={(e) => setForm({ ...form, footer_quote: e.target.value })}
                className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30"
              />
            </div>
            <div>
              <label className="block font-mono text-[10px] uppercase text-white/50 mb-1.5">Footer Attribution</label>
              <input
                type="text"
                value={form.footer_author || ''}
                onChange={(e) => setForm({ ...form, footer_author: e.target.value })}
                className="w-full bg-[#111214] border border-white/10 rounded-lg p-2.5 text-white outline-none focus:border-white/30"
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="bg-white text-[#111214] font-semibold text-xs px-5 py-2.5 rounded-lg hover:bg-white/90 transition-colors flex items-center gap-2"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{saving ? 'Saving...' : 'Save Contact & Socials'}</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
