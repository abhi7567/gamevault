import React, { useState } from 'react';
import { X, Upload, Image as ImageIcon, FileArchive } from 'lucide-react';

export default function UploadModal({ isOpen, onClose, onUploaded, adminToken }) {
  const [title, setTitle] = useState('');
  const [developer, setDeveloper] = useState('');
  const [type, setType] = useState('game');
  const [platform, setPlatform] = useState('Android APK');
  const [category, setCategory] = useState('Action');
  const [version, setVersion] = useState('v1.0.0');
  const [description, setDescription] = useState('');

  const [buildFile, setBuildFile] = useState(null);
  const [iconFile, setIconFile] = useState(null);
  const [iconPreview, setIconPreview] = useState(null);
  const [screenshots, setScreenshots] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleIconChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIconFile(file);
    setIconPreview(URL.createObjectURL(file));
  };

  const handleScreenshotsChange = (e) => {
    setScreenshots(Array.from(e.target.files || []).slice(0, 4));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Title is required.');
      return;
    }

    setError('');
    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('developer', developer || 'Independent');
      formData.append('type', type);
      formData.append('platform', platform);
      formData.append('category', category);
      formData.append('version', version);
      formData.append('description', description);

      if (buildFile) formData.append('buildFile', buildFile);
      if (iconFile) formData.append('iconFile', iconFile);
      screenshots.forEach((file) => formData.append('screenshots', file));

      const res = await fetch('/api/apps', {
        method: 'POST',
        headers: { Authorization: `Bearer ${adminToken}` },
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Upload failed');
      }

      const created = await res.json();
      onUploaded(created);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 70,
        background: 'rgba(4, 5, 9, 0.74)',
        backdropFilter: 'blur(14px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
      }}
    >
      <div
        className="liquid-glass-modal"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 620,
          maxHeight: '92vh',
          overflowY: 'auto',
          borderRadius: 26,
          padding: 26,
          position: 'relative',
        }}
      >
        <button
          onClick={onClose}
          className="btn-secondary"
          aria-label="Close"
          style={{ position: 'absolute', top: 20, right: 20, padding: 8, borderRadius: '50%' }}
        >
          <X size={17} />
        </button>

        <h2 className="font-heading" style={{ fontSize: '1.35rem', fontWeight: 600, marginBottom: 4 }}>
          Upload Build
        </h2>
        <p style={{ color: 'var(--text-dim)', fontSize: '0.86rem', marginBottom: 20 }}>
          Publish an APK, EXE, or ZIP package to the vault.
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* File dropzone */}
          <label
            className="liquid-glass"
            style={{
              borderRadius: 16,
              padding: '18px 16px',
              borderStyle: 'dashed',
              borderColor: buildFile ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.18)',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              cursor: 'pointer',
            }}
          >
            <input
              type="file"
              accept=".apk,.aab,.exe,.zip,.rar,.7z,.ipa,.dmg,.msi"
              onChange={(e) => setBuildFile(e.target.files?.[0] || null)}
              style={{ display: 'none' }}
            />
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.16)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              {buildFile ? <FileArchive size={20} /> : <Upload size={20} />}
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>
                {buildFile ? buildFile.name : 'Choose build file (.apk, .exe, .zip)'}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                {buildFile
                  ? `${(buildFile.size / (1024 * 1024)).toFixed(2)} MB`
                  : 'Up to 500 MB'}
              </div>
            </div>
          </label>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: 12,
            }}
          >
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-dim)', marginBottom: 5 }}>
                Title *
              </label>
              <input
                className="glass-input"
                placeholder="Name of your game or app"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-dim)', marginBottom: 5 }}>
                Developer
              </label>
              <input
                className="glass-input"
                placeholder="Studio or creator name"
                value={developer}
                onChange={(e) => setDeveloper(e.target.value)}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-dim)', marginBottom: 5 }}>
                Type
              </label>
              <select className="glass-input" value={type} onChange={(e) => setType(e.target.value)}>
                <option value="game">Game</option>
                <option value="app">App</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-dim)', marginBottom: 5 }}>
                Platform
              </label>
              <select className="glass-input" value={platform} onChange={(e) => setPlatform(e.target.value)}>
                <option value="Android APK">Android APK</option>
                <option value="Windows EXE">Windows EXE</option>
                <option value="Cross-Platform">Cross-Platform</option>
                <option value="Web / ZIP">Web / ZIP</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-dim)', marginBottom: 5 }}>
                Category
              </label>
              <input
                className="glass-input"
                placeholder="Action, Racing, Utility..."
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-dim)', marginBottom: 5 }}>
                Version
              </label>
              <input
                className="glass-input"
                placeholder="v1.0.0"
                value={version}
                onChange={(e) => setVersion(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-dim)', marginBottom: 5 }}>
              Description
            </label>
            <textarea
              className="glass-input"
              rows={3}
              placeholder="Short overview..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{ resize: 'vertical' }}
            />
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: 12,
            }}
          >
            <label
              className="liquid-glass"
              style={{ borderRadius: 14, padding: 12, display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}
            >
              <input type="file" accept="image/*" onChange={handleIconChange} style={{ display: 'none' }} />
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  background: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                }}
              >
                {iconPreview ? (
                  <img src={iconPreview} alt="Icon" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <ImageIcon size={18} color="rgba(244,245,247,0.7)" />
                )}
              </div>
              <div>
                <div style={{ fontSize: '0.84rem', fontWeight: 500 }}>App Icon</div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                  {iconFile ? iconFile.name : 'Optional image'}
                </div>
              </div>
            </label>

            <label
              className="liquid-glass"
              style={{ borderRadius: 14, padding: 12, display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}
            >
              <input type="file" accept="image/*" multiple onChange={handleScreenshotsChange} style={{ display: 'none' }} />
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  background: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ImageIcon size={18} color="rgba(244,245,247,0.7)" />
              </div>
              <div>
                <div style={{ fontSize: '0.84rem', fontWeight: 500 }}>Screenshots</div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                  {screenshots.length > 0 ? `${screenshots.length} selected` : 'Up to 4 images'}
                </div>
              </div>
            </label>
          </div>

          {error && (
            <div style={{ color: '#fda4af', fontSize: '0.84rem' }}>{error}</div>
          )}

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 6 }}>
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? 'Publishing...' : 'Publish'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
