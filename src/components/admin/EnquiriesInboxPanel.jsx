import React, { useState, useEffect } from 'react';
import { Search, Download, Trash2, RefreshCw, MessageSquare, ChevronDown } from 'lucide-react';
import { useData } from '../../context/DataContext';

const STATUS_OPTIONS = ['All', 'Pending', 'In Progress', 'Contacted', 'Resolved', 'Archived'];

export default function EnquiriesInboxPanel() {
  const {
    inquiries,
    updateInquiryStatus,
    updateInquiryNotes,
    deleteInquiry,
    refreshEnquiries,
    apiConnected,
    authToken
  } = useData();

  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [editingNotesId, setEditingNotesId] = useState(null);
  const [notesDraft, setNotesDraft] = useState('');
  const [expandedIds, setExpandedIds] = useState({});

  const toggleEnquiry = (id) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    if (apiConnected && authToken) {
      refreshEnquiries('All', '').catch(() => {});
    }
  }, [apiConnected, authToken]);

  const filtered = inquiries.filter((inq) => {
    const matchesStatus = statusFilter === 'All' || inq.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchesQ =
      !q ||
      (inq.name || '').toLowerCase().includes(q) ||
      (inq.email || '').toLowerCase().includes(q) ||
      (inq.company || '').toLowerCase().includes(q) ||
      (inq.program || '').toLowerCase().includes(q) ||
      (inq.message || '').toLowerCase().includes(q);
    return matchesStatus && matchesQ;
  });

  const exportCsv = () => {
    const headers = ['Date', 'Name', 'Company', 'Email', 'Phone', 'Program', 'Headcount', 'Preferred Date', 'Status', 'Message'];
    const rows = filtered.map((r) => [
      r.date || '',
      r.name || '',
      r.company || '',
      r.email || '',
      r.phone || '',
      r.program || '',
      r.headcount || '',
      r.preferredDate || '',
      r.status || 'Pending',
      (r.message || '').replace(/"/g, '""')
    ]);
    const csv = [headers.join(','), ...rows.map((row) => row.map((v) => `"${v}"`).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hqx-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">Contact Enquiries Inbox</h2>
          <p className="text-xs text-white/50 mt-1">
            Manage incoming corporate leads from Contact page, Inquiry Modal, and Footer Quick Inquire.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {filtered.length > 0 && (() => {
            const allExpanded = filtered.every((inq) => Boolean(expandedIds[inq.id]));
            return (
              <button
                type="button"
                onClick={() => {
                  const next = {};
                  if (!allExpanded) {
                    filtered.forEach((inq) => {
                      next[inq.id] = true;
                    });
                  }
                  setExpandedIds(next);
                }}
                className="px-3.5 py-2 bg-[#18191D] border border-white/10 rounded-lg text-xs font-mono text-white/80 hover:bg-white/[0.08] transition-colors"
              >
                {allExpanded ? 'Collapse All' : 'Expand All'}
              </button>
            );
          })()}
          {apiConnected && authToken && (
            <button
              type="button"
              onClick={() => refreshEnquiries('All', '')}
              className="px-3.5 py-2 bg-[#18191D] border border-white/10 rounded-lg text-xs font-mono text-white/80 flex items-center gap-1.5 hover:bg-white/[0.08]"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Refresh
            </button>
          )}
          <button
            type="button"
            onClick={exportCsv}
            className="px-4 py-2 bg-white text-[#111214] rounded-lg text-xs font-semibold flex items-center gap-1.5 hover:bg-white/90 transition-colors"
          >
            <Download className="w-3.5 h-3.5" /> Export CSV
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-3 justify-between">
        <div className="flex flex-wrap gap-1.5">
          {STATUS_OPTIONS.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-mono transition-colors ${
                statusFilter === st ? 'bg-white text-[#111214] font-semibold' : 'bg-[#18191D] border border-white/[0.08] text-white/60 hover:text-white'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-3.5 h-3.5 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search name, company, email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#18191D] border border-white/10 rounded-lg pl-8 pr-3 py-2 text-xs text-white placeholder:text-white/35 outline-none focus:border-white/30"
          />
        </div>
      </div>

      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="bg-[#18191D] border border-white/[0.08] rounded-xl p-10 text-center text-xs text-white/45">
            No enquiries match your current filter.
          </div>
        ) : (
          filtered.map((inq) => {
            const isOpen = Boolean(expandedIds[inq.id]);
            return (
            <div key={inq.id} className="bg-[#18191D] border border-white/[0.08] rounded-xl overflow-hidden transition-colors">
              <div
                role="button"
                tabIndex={0}
                onClick={() => toggleEnquiry(inq.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleEnquiry(inq.id);
                  }
                }}
                className={`p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 cursor-pointer hover:bg-white/[0.02] transition-colors ${
                  isOpen ? 'pb-4 border-b border-white/[0.07]' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-semibold text-white">{inq.name}</h3>
                    {inq.company && (
                      <span className="text-[11px] font-mono bg-white/[0.08] text-white/80 px-2.5 py-0.5 rounded">{inq.company}</span>
                    )}
                    {inq.designation && (
                      <span className="text-[11px] text-white/50">({inq.designation})</span>
                    )}
                    {!isOpen && inq.program && (
                      <span className="text-[11px] font-mono text-amber-300/90 bg-amber-400/10 border border-amber-400/20 px-2 py-0.5 rounded">
                        {inq.program}
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] font-mono text-white/50 mt-1 flex flex-wrap gap-3">
                    <span>Email: {inq.email}</span>
                    {inq.phone && <span>Phone: {inq.phone}</span>}
                    <span>Date: {inq.date || '—'}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                  <select
                    value={inq.status || 'Pending'}
                    onChange={(e) => updateInquiryStatus(inq.id, e.target.value)}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-mono font-bold uppercase border outline-none cursor-pointer ${
                      inq.status === 'Resolved'
                        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                        : inq.status === 'Contacted'
                        ? 'bg-blue-500/15 text-blue-300 border-blue-500/30'
                        : inq.status === 'In Progress'
                        ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                        : 'bg-white text-[#111214] border-white'
                    }`}
                  >
                    {STATUS_OPTIONS.filter((s) => s !== 'All').map((st) => (
                      <option key={st} value={st} className="bg-[#18191D] text-white">{st}</option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm(`Delete enquiry from ${inq.name}?`)) {
                        deleteInquiry(inq.id);
                      }
                    }}
                    className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg"
                    title="Delete enquiry"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleEnquiry(inq.id)}
                    aria-label={isOpen ? 'Collapse enquiry details' : 'Expand enquiry details'}
                    className="p-2 text-white/60 hover:text-white hover:bg-white/[0.06] rounded-lg transition-colors"
                  >
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180 text-amber-300' : ''}`} />
                  </button>
                </div>
              </div>

              {isOpen && (
                <div className="p-5 pt-4 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-[#111214]/80 border border-white/[0.06] p-3.5 rounded-lg text-white/80">
                    <div><span className="font-mono text-[10px] uppercase text-white/40 block">Program</span>{inq.program || 'General'}</div>
                    <div><span className="font-mono text-[10px] uppercase text-white/40 block">Cohort Size</span>{inq.headcount || '—'}</div>
                    <div><span className="font-mono text-[10px] uppercase text-white/40 block">Preferred Date</span>{inq.preferredDate || '—'}</div>
                  </div>

                  {inq.message && (
                    <p className="text-xs text-white/75 leading-relaxed bg-[#111214]/50 p-3.5 rounded-lg border border-white/[0.05]">
                      {inq.message}
                    </p>
                  )}

                  <div className="pt-1">
                    {editingNotesId === inq.id ? (
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={notesDraft}
                          onChange={(e) => setNotesDraft(e.target.value)}
                          placeholder="Add internal follow-up notes..."
                          className="flex-1 bg-[#111214] border border-white/15 rounded-lg px-3 py-1.5 text-xs text-white outline-none focus:border-white/30"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            updateInquiryNotes(inq.id, notesDraft);
                            setEditingNotesId(null);
                          }}
                          className="px-3 py-1.5 bg-white text-[#111214] rounded-lg text-xs font-semibold"
                        >
                          Save Note
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingNotesId(inq.id);
                          setNotesDraft(inq.admin_notes || '');
                        }}
                        className="text-[11px] font-mono text-white/50 hover:text-white flex items-center gap-1.5"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>{inq.admin_notes ? `Note: ${inq.admin_notes}` : 'Add internal follow-up note'}</span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
            );
          })
        )}
      </div>
    </div>
  );
}
