import React, { useState } from 'react';
import { X, Volume2, VolumeX, ExternalLink, Play } from 'lucide-react';
import AdSlot from './AdSlot';

export default function CornerVideoAd({ adConfig }) {
  const [dismissed, setDismissed] = useState(false);
  const [muted, setMuted] = useState(true);

  if (dismissed || !adConfig?.enabled || !adConfig?.placements?.cornerVideo) {
    return null;
  }

  const customHtml = adConfig?.codes?.cornerVideoHtml;
  const sponsorUrl = adConfig?.sponsor?.url || 'https://arwf.org/4/95dbf5fc5bd5d53c6dac27174a18cb59';

  return (
    <div
      className="liquid-glass-modal"
      style={{
        position: 'fixed',
        bottom: 18,
        right: 18,
        zIndex: 55,
        width: 296,
        borderRadius: 18,
        overflow: 'hidden',
        boxShadow: '0 22px 55px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.28)',
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '6px 10px',
          background: 'rgba(5, 6, 12, 0.65)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          fontSize: '0.68rem',
          color: 'var(--text-muted)',
        }}
      >
        <span style={{ letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 600 }}>
          Sponsored Video
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <button
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? 'Unmute' : 'Mute'}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-dim)',
              cursor: 'pointer',
              display: 'flex',
              padding: 2,
            }}
          >
            {muted ? <VolumeX size={13} /> : <Volume2 size={13} />}
          </button>
          <button
            onClick={() => setDismissed(true)}
            aria-label="Close video ad"
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-dim)',
              cursor: 'pointer',
              display: 'flex',
              padding: 2,
            }}
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Video Ad Body */}
      {customHtml && customHtml.trim() ? (
        <div style={{ padding: 6 }}>
          <AdSlot variant="banner" html={customHtml} sponsor={adConfig?.sponsor} />
        </div>
      ) : (
        <a
          href={sponsorUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'block',
            position: 'relative',
            height: 158,
            textDecoration: 'none',
            color: '#fff',
            overflow: 'hidden',
            background:
              'radial-gradient(circle at 75% 25%, rgba(56,189,248,0.45), transparent 55%), linear-gradient(135deg, #0f172a 0%, #1e1b4b 55%, #090d16 100%)',
          }}
        >
          {/* Animated scanline / glow */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(120deg, transparent 25%, rgba(255,255,255,0.09) 50%, transparent 75%)',
              animation: 'drift 6s ease-in-out infinite alternate',
              pointerEvents: 'none',
            }}
          />

          <div
            style={{
              position: 'relative',
              zIndex: 2,
              height: '100%',
              padding: 14,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.16)',
                  border: '1px solid rgba(255, 255, 255, 0.35)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Play size={14} fill="#fff" />
              </div>
              <span style={{ fontSize: '0.74rem', fontWeight: 600, color: '#7dd3fc' }}>
                {adConfig?.sponsor?.title || 'Featured Offer'}
              </span>
            </div>

            <div>
              <div className="font-heading" style={{ fontSize: '0.92rem', fontWeight: 600, marginBottom: 4 }}>
                {adConfig?.sponsor?.subtitle || 'Exclusive gaming deals & rewards.'}
              </div>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  fontSize: '0.76rem',
                  fontWeight: 600,
                  padding: '4px 10px',
                  borderRadius: 999,
                  background: 'rgba(255, 255, 255, 0.16)',
                  border: '1px solid rgba(255, 255, 255, 0.28)',
                }}
              >
                {adConfig?.sponsor?.cta || 'Watch & Claim'} <ExternalLink size={11} />
              </span>
            </div>
          </div>
        </a>
      )}
    </div>
  );
}
