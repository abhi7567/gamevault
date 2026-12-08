import React, { useMemo, useState } from 'react';
import { Clock, ArrowUpRight, Plus } from 'lucide-react';
import AdSlot from './AdSlot';

const NEWS_CATEGORIES = ['All', 'Mobile Gaming', 'Esports', 'Industry', 'Guides'];

export default function NewsSection({
  news,
  search,
  isAdmin,
  onSelectArticle,
  onOpenPublish,
  adConfig,
}) {
  const [category, setCategory] = useState('All');

  const filtered = useMemo(() => {
    return news.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        const match =
          item.title.toLowerCase().includes(q) ||
          item.summary.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [news, category, search]);

  const lead = filtered[0] || null;
  const rest = filtered.slice(1);
  const showGridAd = Boolean(adConfig?.enabled && adConfig?.placements?.grid && filtered.length > 0);

  return (
    <section>
      {/* Header & Category Pills */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 14,
          marginBottom: 24,
        }}
      >
        <div>
          <h1 className="font-heading" style={{ fontSize: 'clamp(1.65rem, 3vw, 2.2rem)', fontWeight: 700 }}>
            Gaming News
          </h1>
          <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem', marginTop: 4 }}>
            Latest releases, esports brackets, and mobile tech updates.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
          <div
            className="liquid-glass"
            style={{ borderRadius: 999, padding: 4, display: 'inline-flex', gap: 2, flexWrap: 'wrap' }}
          >
            {NEWS_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`glass-pill ${category === cat ? 'active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {isAdmin && (
            <button className="btn-primary" onClick={onOpenPublish}>
              <Plus size={16} />
              Post News
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="liquid-glass" style={{ borderRadius: 22, padding: 52, textAlign: 'center' }}>
          <p style={{ fontSize: '1rem', fontWeight: 500, marginBottom: 6 }}>No articles found</p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
            Try a different category or search query.
          </p>
        </div>
      ) : (
        <>
          {/* Lead Story */}
          {lead && (
            <article
              className="liquid-glass vault-card"
              onClick={() => onSelectArticle(lead)}
              style={{
                borderRadius: 28,
                padding: '28px',
                marginBottom: 22,
                background: lead.coverUrl
                  ? `linear-gradient(90deg, rgba(7,8,13,0.92) 35%, rgba(7,8,13,0.65) 100%), url(${lead.coverUrl}) center/cover no-repeat`
                  : `radial-gradient(circle at 88% 20%, ${lead.accent || '#38bdf8'}35, transparent 55%), linear-gradient(155deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.03) 100%)`,
              }}
            >
              <div style={{ maxWidth: 680 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      padding: '4px 11px',
                      borderRadius: 999,
                      background: `${lead.accent || '#38bdf8'}24`,
                      border: `1px solid ${lead.accent || '#38bdf8'}55`,
                      color: lead.accent || '#38bdf8',
                    }}
                  >
                    {lead.category}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <Clock size={13} />
                    {lead.readTime}
                  </span>
                </div>

                <h2 className="font-heading" style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2.15rem)', fontWeight: 700, lineHeight: 1.2, marginBottom: 10 }}>
                  {lead.title}
                </h2>
                <p style={{ color: 'var(--text-dim)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: 18 }}>
                  {lead.summary}
                </p>

                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.86rem', fontWeight: 600, color: '#7dd3fc' }}>
                  Read Article <ArrowUpRight size={15} />
                </span>
              </div>
            </article>
          )}

          {/* News Cards Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(295px, 1fr))',
              gap: 18,
            }}
          >
            {rest.map((article) => {
              const accent = article.accent || '#38bdf8';
              return (
                <article
                  key={article.id}
                  className="liquid-glass vault-card"
                  onClick={() => onSelectArticle(article)}
                  style={{ borderRadius: 24, display: 'flex', flexDirection: 'column' }}
                >
                  <div
                    style={{
                      height: 104,
                      padding: 14,
                      background: article.coverUrl
                        ? `url(${article.coverUrl}) center/cover no-repeat`
                        : `radial-gradient(circle at 85% 20%, ${accent}45, transparent 58%), linear-gradient(135deg, rgba(255,255,255,0.07), rgba(10,14,26,0.78))`,
                      borderBottom: '1px solid rgba(255,255,255,0.09)',
                      display: 'flex',
                      alignItems: 'flex-start',
                      justifyContent: 'space-between',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '0.68rem',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        padding: '4px 10px',
                        borderRadius: 999,
                        background: 'rgba(5,6,10,0.58)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255,255,255,0.16)',
                        color: accent,
                      }}
                    >
                      {article.category}
                    </span>
                  </div>

                  <div style={{ padding: 18, display: 'flex', flexDirection: 'column', flex: 1, gap: 10 }}>
                    <h3 className="font-heading" style={{ fontSize: '1.05rem', fontWeight: 600, lineHeight: 1.35 }}>
                      {article.title}
                    </h3>
                    <p
                      style={{
                        fontSize: '0.84rem',
                        lineHeight: 1.55,
                        color: 'var(--text-dim)',
                        display: '-webkit-box',
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        flex: 1,
                      }}
                    >
                      {article.summary}
                    </p>

                    <div
                      style={{
                        paddingTop: 12,
                        borderTop: '1px solid rgba(255,255,255,0.08)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        fontSize: '0.78rem',
                        color: 'var(--text-muted)',
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        <Clock size={12} />
                        {article.readTime}
                      </span>
                      <span style={{ color: '#7dd3fc', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        Read <ArrowUpRight size={13} />
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}

            {showGridAd && (
              <AdSlot
                variant="card"
                html={adConfig?.codes?.gridHtml}
                sponsor={adConfig?.sponsor}
              />
            )}
          </div>
        </>
      )}
    </section>
  );
}
