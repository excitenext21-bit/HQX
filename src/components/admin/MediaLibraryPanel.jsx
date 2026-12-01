import React, { useState, useEffect } from 'react';
import { Upload, Copy, Check, Trash2, Image as ImageIcon, Film, FolderOpen, X } from 'lucide-react';
import { useData } from '../../context/DataContext';

const FOLDERS = ['all', 'hero', 'logos', 'team', 'events', 'general'];

export function MediaPickerModal({ isOpen, onClose, onSelect }) {
  const { mediaLibrary, refreshMedia, uploadMedia, apiConnected } = useData();
  const [folder, setFolder] = useState('all');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (isOpen && apiConnected) {
      refreshMedia(folder).catch(() => {});
    }
  }, [isOpen, folder, apiConnected]);

  if (!isOpen) return null;

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const item = await uploadMedia(file, folder === 'all' ? 'general' : folder);
      if (item?.file_url) {
        onSelect(item.file_url);
        onClose();
      }
    } catch (err) {
      alert(err.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-[#18191D] border border-white/15 text-white max-w-3xl w-full rounded-2xl shadow-2xl p-6 max-h-[85vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div>
            <h3 className="text-base font-semibold">Select or Upload Media</h3>
            <p className="text-xs text-white/50">Choose an uploaded asset from your Hostinger media library</p>
          </div>
          <button type="button" onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/10 text-white/70">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-b border-white/10">
          <div className="flex flex-wrap gap-1.5">
            {FOLDERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFolder(f)}
                className={`px-3 py-1 rounded-lg text-[11px] font-mono uppercase ${
                  folder === f ? 'bg-white text-[#111214] font-semibold' : 'bg-[#111214] text-white/60 hover:text-white'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {apiConnected && (
            <label className="cursor-pointer bg-white text-[#111214] px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 hover:bg-white/90 transition-colors">
              <Upload className="w-3.5 h-3.5" />
              <span>{uploading ? 'Uploading...' : 'Upload New'}</span>
              <input type="file" className="hidden" accept="image/*,video/mp4,.svg" onChange={handleUpload} disabled={uploading} />
            </label>
          )}
        </div>

        <div className="flex-1 overflow-y-auto py-4">
          {!apiConnected ? (
            <div className="text-center py-10 text-xs text-white/55">
              Hostinger DB/Media API is not connected yet. You can paste any image path (e.g. <code>/images/...</code>) or URL directly in the field.
            </div>
          ) : mediaLibrary.length === 0 ? (
            <div className="text-center py-10 text-xs text-white/55">
              No uploaded media in this folder yet. Upload an image above to get started.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {mediaLibrary.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelect(item.file_url);
                    onClose();
                  }}
                  className="group border border-white/10 rounded-xl overflow-hidden text-left hover:border-white/30 transition-all bg-[#111214]"
                >
                  <div className="aspect-video bg-black flex items-center justify-center overflow-hidden">
                    {item.mime_type?.startsWith('video/') ? (
                      <Film className="w-7 h-7 text-amber-400" />
                    ) : (
                      <img src={item.file_url} alt={item.alt_text || item.original_name} className="w-full h-full object-contain group-hover:scale-105 transition-transform" />
                    )}
                  </div>
                  <div className="p-2">
                    <div className="text-[11px] font-medium text-white truncate">{item.original_name}</div>
                    <div className="text-[10px] font-mono text-white/45 uppercase">{item.folder}</div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function MediaLibraryPanel() {
  const { mediaLibrary, refreshMedia, uploadMedia, deleteMedia, apiConnected } = useData();
  const [folder, setFolder] = useState('all');
  const [uploadFolder, setUploadFolder] = useState('general');
  const [altText, setAltText] = useState('');
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    if (apiConnected) {
      refreshMedia(folder).catch(() => {});
    }
  }, [folder, apiConnected]);

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!apiConnected) {
      alert('Connect Hostinger MySQL + PHP API (public/api/config.php) to upload files to /uploads/.');
      return;
    }
    setUploading(true);
    try {
      await uploadMedia(file, uploadFolder, altText);
      setAltText('');
      e.target.value = '';
    } catch (err) {
      alert(err.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const copyUrl = (item) => {
    navigator.clipboard.writeText(item.file_url);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">Media &amp; Image Library</h2>
          <p className="text-xs text-white/50 mt-1">
            Upload images, SVG logos, and hero videos directly to your Hostinger server (`/uploads/`).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 bg-[#18191D] border border-white/[0.08] p-2 rounded-xl">
          <select
            value={uploadFolder}
            onChange={(e) => setUploadFolder(e.target.value)}
            className="text-xs font-mono border border-white/10 rounded-lg px-2.5 py-2 bg-[#111214] text-white"
          >
            {FOLDERS.filter((f) => f !== 'all').map((f) => (
              <option key={f} value={f}>Folder: {f}</option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Alt text (optional)"
            value={altText}
            onChange={(e) => setAltText(e.target.value)}
            className="text-xs bg-[#111214] border border-white/10 rounded-lg px-2.5 py-2 w-40 text-white outline-none focus:border-white/30"
          />
          <label className="cursor-pointer bg-white text-[#111214] px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 hover:bg-white/90 transition-colors">
            <Upload className="w-3.5 h-3.5" />
            <span>{uploading ? 'Uploading...' : 'Upload Asset'}</span>
            <input type="file" className="hidden" accept="image/*,video/mp4,.svg" onChange={handleUpload} disabled={uploading} />
          </label>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {FOLDERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFolder(f)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-mono uppercase flex items-center gap-1.5 transition-colors ${
              folder === f ? 'bg-white text-[#111214] font-semibold' : 'bg-[#18191D] border border-white/[0.08] text-white/60 hover:text-white'
            }`}
          >
            <FolderOpen className="w-3.5 h-3.5" />
            <span>{f}</span>
          </button>
        ))}
      </div>

      {!apiConnected ? (
        <div className="bg-[#18191D] border border-amber-500/25 rounded-xl p-8 text-center space-y-2">
          <ImageIcon className="w-8 h-8 text-amber-400 mx-auto" />
          <h3 className="text-base font-semibold text-white">Hostinger Media Storage Ready</h3>
          <p className="text-xs text-white/60 max-w-lg mx-auto">
            Once <code className="bg-white/10 px-1 rounded">public/api/config.php</code> is configured with your Hostinger MySQL credentials, uploaded images and videos will appear here and be selectable across Heroes, Team, and Page Sections.
          </p>
        </div>
      ) : mediaLibrary.length === 0 ? (
        <div className="bg-[#18191D] border border-white/[0.08] rounded-xl p-12 text-center text-xs text-white/45">
          No assets in this folder yet. Upload an image, SVG, or MP4 above.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {mediaLibrary.map((item) => (
            <div key={item.id} className="bg-[#18191D] border border-white/[0.08] rounded-xl overflow-hidden flex flex-col">
              <div className="aspect-video bg-[#0B0C0E] flex items-center justify-center overflow-hidden">
                {item.mime_type?.startsWith('video/') ? (
                  <Film className="w-8 h-8 text-amber-400" />
                ) : (
                  <img src={item.file_url} alt={item.alt_text || item.original_name} className="w-full h-full object-contain" />
                )}
              </div>
              <div className="p-3 flex-1 flex flex-col justify-between gap-2">
                <div>
                  <div className="text-xs font-medium text-white truncate">{item.original_name}</div>
                  <div className="text-[10px] font-mono text-white/45 truncate">{item.file_url}</div>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-white/[0.07]">
                  <button
                    type="button"
                    onClick={() => copyUrl(item)}
                    className="text-[11px] font-mono flex items-center gap-1 text-white/65 hover:text-white"
                  >
                    {copiedId === item.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === item.id ? 'Copied' : 'Copy URL'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm(`Delete ${item.original_name}?`)) {
                        deleteMedia(item.id).catch((err) => alert(err.message));
                      }
                    }}
                    className="p-1 text-red-400 hover:bg-red-500/10 rounded"
                    title="Delete file"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
