import React, { useState } from 'react';
import { X, Image as ImageIcon, Newspaper } from 'lucide-react';

export default function PublishNewsModal({ isOpen, onClose, adminToken, onPublished }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Mobile Gaming');
  const [readTime, setReadTime] = useState('3 min read');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [coverFile, setCoverFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Headline is required.');
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('category', category);
      formData.append('readTime', readTime);
      formData.append('summary', summary);
      formData.append('content', content);
      if (coverFile) formData.append('coverFile', coverFile);

      const res = await fetch('/api/news', {
        method: 'POST',
        headers: { Authorization: `Bearer ${adminToken}` },
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to publish');
      }

      const created = await res.json();
      setTitle('');
      setSummary('');
      setContent('');
      setCoverFile(null);
      onPublished(created);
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
        zIndex: 75,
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
          maxWidth: 600,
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

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
          <Newspaper size={19} color="#7dd3fc" />
          <h2 className="font-heading" style={{ fontSize: '1.35rem', fontWeight: 600 }}>
            Post Gaming News
          </h2>
        </div>
        <p style={{ color: 'var(--text-dim)', fontSize: '0.86rem', marginBottom: 18 }}>
          Publish updates, patch notes, or gaming guides.
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-dim)', marginBottom: 5 }}>
              Headline *
            </label>
            <input
              className="glass-input"
              placeholder="e.g. BGMI & COD Mobile Season Update Highlights"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-dim)', marginBottom: 5 }}>
                Category
              </label>
              <select className="glass-input" value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="Mobile Gaming">Mobile Gaming</option>
                <option value="Esports">Esports</option>
                <option value="Industry">Industry</option>
                <option value="Guides">Guides</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-dim)', marginBottom: 5 }}>
                Read Time
              </label>
              <input
                className="glass-input"
                placeholder="3 min read"
                value={readTime}
                onChange={(e) => setReadTime(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-dim)', marginBottom: 5 }}>
              Short Summary
            </label>
            <input
              className="glass-input"
              placeholder="One-line hook shown on the news card..."
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-dim)', marginBottom: 5 }}>
              Full Article
            </label>
            <textarea
              className="glass-input"
              rows={5}
              placeholder="Write the full gaming news story..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              style={{ resize: 'vertical' }}
            />
          </div>

          <label
            className="liquid-glass"
            style={{ borderRadius: 14, padding: 12, display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}
          >
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setCoverFile(e.target.files?.[0] || null)}
              style={{ display: 'none' }}
            />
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
              <div style={{ fontSize: '0.84rem', fontWeight: 500 }}>Cover Image (optional)</div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                {coverFile ? coverFile.name : 'PNG / JPG / WebP'}
              </div>
            </div>
          </label>

          {error && <div style={{ color: '#fda4af', fontSize: '0.84rem' }}>{error}</div>}

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 4 }}>
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? 'Publishing...' : 'Publish News'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
