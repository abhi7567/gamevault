import React, { useState } from 'react';
import { X, Clock, Trash2, Newspaper } from 'lucide-react';

export default function NewsModal({ article, onClose, isAdmin, adminToken, onDeleted }) {
  const [deleting, setDeleting] = useState(false);

  if (!article) return null;
  const accent = article.accent || '#38bdf8';

  const handleDelete = async () => {
    setDeleting(true);
    try {
      const res = await fetch(`/api/news/${article.id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (res.ok) {
        onDeleted(article.id);
        onClose();
      }
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 65,
        background: 'rgba(4, 5, 9, 0.76)',
        backdropFilter: 'blur(14px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
      }}
    >
      <article
        className="liquid-glass-modal"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 680,
          maxHeight: '90vh',
          overflowY: 'auto',
          borderRadius: 26,
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        <button
          onClick={onClose}
          className="btn-secondary"
          aria-label="Close"
          style={{
            position: 'absolute',
            top: 16,
            right: 16,
            zIndex: 5,
            padding: 8,
            borderRadius: '50%',
            background: 'rgba(5, 6, 10, 0.55)',
          }}
        >
          <X size={17} />
        </button>

        {/* Cover */}
        <div
          style={{
            height: article.coverUrl ? 220 : 120,
            background: article.coverUrl
              ? `url(${article.coverUrl}) center/cover no-repeat`
              : `radial-gradient(circle at 80% 25%, ${accent}45, transparent 60%), linear-gradient(135deg, rgba(255,255,255,0.08), rgba(10,14,26,0.85))`,
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            display: 'flex',
            alignItems: 'flex-end',
            padding: '18px 26px',
          }}
        >
          <span
            style={{
              fontSize: '0.72rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              padding: '4px 11px',
              borderRadius: 999,
              background: 'rgba(5,6,10,0.65)',
              backdropFilter: 'blur(10px)',
              border: `1px solid ${accent}55`,
              color: accent,
            }}
          >
            {article.category}
          </span>
        </div>

        <div style={{ padding: 26 }}>
          <h2 className="font-heading" style={{ fontSize: 'clamp(1.35rem, 2.5vw, 1.75rem)', fontWeight: 700, lineHeight: 1.25, marginBottom: 10 }}>
            {article.title}
          </h2>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              fontSize: '0.8rem',
              color: 'var(--text-muted)',
              marginBottom: 20,
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Newspaper size={13} />
              {article.author}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Clock size={13} />
              {article.readTime}
            </span>
            <span>{new Date(article.createdAt).toLocaleDateString()}</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, color: 'var(--text-dim)', fontSize: '0.96rem', lineHeight: 1.72 }}>
            {article.content.split('\n').filter(Boolean).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          {isAdmin && (
            <div style={{ marginTop: 26, paddingTop: 18, borderTop: '1px solid rgba(255,255,255,0.08)', display: 'flex', justifyContent: 'flex-end' }}>
              <button
                className="btn-secondary"
                onClick={handleDelete}
                disabled={deleting}
                style={{ color: '#fda4af', borderColor: 'rgba(244,63,94,0.25)' }}
              >
                <Trash2 size={15} />
                {deleting ? 'Removing...' : 'Delete Article'}
              </button>
            </div>
          )}
        </div>
      </article>
    </div>
  );
}
