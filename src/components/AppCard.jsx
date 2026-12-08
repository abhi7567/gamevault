import React, { useState } from 'react';
import { Download, Gamepad2, AppWindow, ArrowUpRight } from 'lucide-react';

export default function AppCard({ item, onSelect }) {
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const accent = item.accent || '#38bdf8';
  const Icon = item.type === 'game' ? Gamepad2 : AppWindow;
  const coverImage = item.screenshots && item.screenshots.length > 0 ? item.screenshots[0] : null;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y, active: true });
  };

  return (
    <article
      className="liquid-glass vault-card"
      onClick={() => onSelect(item)}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      style={{
        borderRadius: 24,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Interactive Liquid Specular Spotlight */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          opacity: spot.active ? 1 : 0,
          transition: 'opacity 0.3s ease',
          background: `radial-gradient(320px circle at ${spot.x}% ${spot.y}%, rgba(255,255,255,0.14), transparent 65%)`,
          zIndex: 2,
        }}
      />

      {/* Sleek Game / App Cover Banner */}
      <div
        style={{
          position: 'relative',
          height: 112,
          overflow: 'hidden',
          background: coverImage
            ? `url(${coverImage}) center/cover no-repeat`
            : `radial-gradient(circle at 85% 20%, ${accent}55, transparent 58%), linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(10,14,26,0.75) 100%)`,
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        {/* Subtle diagonal light beam */}
        {!coverImage && (
          <div
            style={{
              position: 'absolute',
              inset: -20,
              background: `linear-gradient(115deg, transparent 35%, ${accent}24 50%, transparent 65%)`,
              pointerEvents: 'none',
            }}
          />
        )}

        {/* Type pill in top-right */}
        <span
          style={{
            position: 'absolute',
            top: 12,
            right: 12,
            fontSize: '0.68rem',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            padding: '4px 10px',
            borderRadius: 999,
            background: 'rgba(5, 6, 10, 0.55)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            color: 'rgba(248, 250, 252, 0.9)',
          }}
        >
          {item.type}
        </span>
      </div>

      {/* Card Body */}
      <div
        style={{
          padding: '0 18px 18px',
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          gap: 12,
          position: 'relative',
          zIndex: 3,
        }}
      >
        {/* Overlapping Squircle Icon + Title */}
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 13, marginTop: -26 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              flexShrink: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: `linear-gradient(145deg, rgba(30, 36, 56, 0.92), rgba(12, 15, 24, 0.96))`,
              border: `1px solid ${accent}66`,
              boxShadow: `0 10px 24px rgba(0,0,0,0.5), 0 0 18px ${accent}28, inset 0 1px 0 rgba(255,255,255,0.35)`,
              overflow: 'hidden',
            }}
          >
            {item.iconUrl ? (
              <img
                src={item.iconUrl}
                alt={item.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              <Icon size={24} strokeWidth={1.7} color={accent} />
            )}
          </div>

          <div style={{ minWidth: 0, flex: 1, paddingBottom: 2 }}>
            <h3
              className="font-heading"
              style={{
                fontSize: '1.08rem',
                fontWeight: 600,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                marginBottom: 2,
              }}
            >
              {item.title}
            </h3>
            <p
              style={{
                fontSize: '0.79rem',
                color: 'var(--text-dim)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {item.developer} · {item.category}
            </p>
          </div>
        </div>

        {/* Description */}
        <p
          style={{
            fontSize: '0.84rem',
            lineHeight: 1.55,
            color: 'var(--text-dim)',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            minHeight: 40,
          }}
        >
          {item.description}
        </p>

        {/* Footer */}
        <div
          style={{
            marginTop: 'auto',
            paddingTop: 12,
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '0.78rem',
            color: 'var(--text-muted)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span
              style={{
                padding: '3px 10px',
                borderRadius: 999,
                background: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                color: 'var(--text-dim)',
                fontWeight: 500,
              }}
            >
              {item.platform}
            </span>
            <span>{item.version}</span>
          </div>

          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              color: accent,
              fontWeight: 600,
            }}
          >
            <Download size={13} />
            {item.size}
            <ArrowUpRight size={13} />
          </span>
        </div>
      </div>
    </article>
  );
}
