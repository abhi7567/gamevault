import React, { useState } from 'react';
import { X, Clock, Trash2, Newspaper } from 'lucide-react';
import AdSlot from './AdSlot';

export default function NewsModal({ article, onClose, isAdmin, adminToken, onDeleted, adConfig }) {
  const [deleting, setDeleting] = useState(false);

  if (!article) return null;
  const accent = article.accent || '#38bdf8';
  const blocks = article.content.split('\n').filter(Boolean);
  const midIndex = Math.max(2, Math.floor(blocks.length / 2));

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
          maxWidth: 740,
          maxHeight: '90vh',
          overflowY: 'auto',
          borderRadius: 26,
          position: 'relative',
        }}
      >
        <button
          onClick={onClose}
          className="btn-secondary"
          aria-label="Close"
          style={{
            position: 'sticky',
            top: 16,
            float: 'right',
            marginRight: 16,
            zIndex: 5,
            padding: 8,
            borderRadius: '50%',
            background: 'rgba(5, 6, 10, 0.65)',
          }}
        >
          <X size={17} />
        </button>

        {/* Cover */}
        <div
          style={{
            height: article.coverUrl ? 260 : 130,
            background: article.coverUrl
              ? `linear-gradient(180deg, transparent 35%, rgba(10,12,20,0.92) 100%), url(${article.coverUrl}) center/cover no-repeat`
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
              background: 'rgba(5,6,10,0.68)',
              backdropFilter: 'blur(10px)',
              border: `1px solid ${accent}55`,
              color: accent,
            }}
          >
            {article.category}
          </span>
        </div>

        <div style={{ padding: 26 }}>
          <h2
            className="font-heading"
            style={{
              fontSize: 'clamp(1.4rem, 2.6vw, 1.9rem)',
              fontWeight: 700,
              lineHeight: 1.24,
              marginBottom: 10,
            }}
          >
            {article.title}
          </h2>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              fontSize: '0.8rem',
              color: 'var(--text-muted)',
              marginBottom: 22,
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

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 15,
              color: 'var(--text-dim)',
              fontSize: '0.96rem',
              lineHeight: 1.75,
            }}
          >
            {blocks.map((block, i) => (
              <React.Fragment key={i}>
                {block.startsWith('## ') ? (
                  <h3
                    className="font-heading"
                    style={{
                      fontSize: '1.18rem',
                      fontWeight: 600,
                      color: '#fff',
                      marginTop: 10,
                    }}
                  >
                    {block.slice(3)}
                  </h3>
                ) : (
                  <p>{block}</p>
                )}

                {/* Secondary gallery photo inside article */}
                {i === 2 && article.galleryImages && article.galleryImages.length > 0 && (
                  <div style={{ margin: '10px 0' }}>
                    {article.galleryImages.map((img, idx) => (
                      <img
                        key={idx}
                        src={img}
                        alt={`${article.title} showcase ${idx + 1}`}
                        style={{
                          width: '100%',
                          maxHeight: 320,
                          objectFit: 'cover',
                          borderRadius: 16,
                          border: '1px solid rgba(255,255,255,0.14)',
                        }}
                      />
                    ))}
                  </div>
                )}

                {/* Mid-Article Ad */}
                {i === midIndex && adConfig?.enabled && (
                  <div style={{ margin: '12px 0' }}>
                    <AdSlot
                      variant="banner"
                      html={adConfig?.codes?.downloadGateHtml}
                      sponsor={adConfig?.sponsor}
                    />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          {isAdmin && (
            <div
              style={{
                marginTop: 26,
                paddingTop: 18,
                borderTop: '1px solid rgba(255,255,255,0.08)',
                display: 'flex',
                justifyContent: 'flex-end',
              }}
            >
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
