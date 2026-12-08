import React, { useEffect, useRef } from 'react';
import { ExternalLink, Sparkles } from 'lucide-react';

export default function AdSlot({ variant = 'banner', html = '', sponsor }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !html || !html.trim()) return;

    el.innerHTML = '';
    const tpl = document.createElement('template');
    tpl.innerHTML = html.trim();

    const scripts = [];
    Array.from(tpl.content.childNodes).forEach((node) => {
      if (node.nodeName === 'SCRIPT') {
        scripts.push(node);
      } else {
        el.appendChild(node.cloneNode(true));
      }
    });

    scripts.forEach((oldScript) => {
      const s = document.createElement('script');
      Array.from(oldScript.attributes).forEach((attr) => {
        s.setAttribute(attr.name, attr.value);
      });
      if (oldScript.textContent) s.textContent = oldScript.textContent;
      el.appendChild(s);
    });
  }, [html]);

  // If Admin pasted real ad network HTML/script (AdSense, Adsterra, Monetag, etc.)
  if (html && html.trim()) {
    return (
      <div
        className="liquid-glass"
        style={{
          borderRadius: variant === 'card' ? 24 : 18,
          padding: 14,
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: variant === 'card' ? 250 : 96,
          overflow: 'hidden',
        }}
      >
        <span
          style={{
            alignSelf: 'flex-start',
            fontSize: '0.66rem',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
          }}
        >
          Sponsored
        </span>
        <div ref={containerRef} style={{ width: '100%', textAlign: 'center' }} />
      </div>
    );
  }

  // Sleek Liquid Glass House / Sponsor Ad fallback
  const sp = sponsor || {
    title: 'CloudPlay Pro Pass',
    subtitle: 'Stream PC & console titles on mobile with zero lag.',
    cta: 'Learn More',
    url: 'https://example.com',
  };

  if (variant === 'card') {
    return (
      <a
        href={sp.url}
        target="_blank"
        rel="noopener noreferrer"
        className="liquid-glass vault-card"
        style={{
          borderRadius: 24,
          textDecoration: 'none',
          color: 'inherit',
          display: 'flex',
          flexDirection: 'column',
          background:
            'radial-gradient(circle at 85% 15%, rgba(56,189,248,0.22), transparent 55%), linear-gradient(155deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.03) 100%)',
        }}
      >
        <div
          style={{
            height: 112,
            padding: 14,
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
            background: 'linear-gradient(135deg, rgba(56,189,248,0.18), rgba(139,92,246,0.16))',
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Sparkles size={18} color="#7dd3fc" />
          </div>
          <span
            style={{
              fontSize: '0.66rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              padding: '4px 10px',
              borderRadius: 999,
              background: 'rgba(5,6,10,0.5)',
              border: '1px solid rgba(255,255,255,0.14)',
              color: 'var(--text-dim)',
            }}
          >
            Sponsored
          </span>
        </div>

        <div style={{ padding: 18, display: 'flex', flexDirection: 'column', flex: 1, gap: 10 }}>
          <h3 className="font-heading" style={{ fontSize: '1.08rem', fontWeight: 600 }}>
            {sp.title}
          </h3>
          <p style={{ fontSize: '0.84rem', lineHeight: 1.55, color: 'var(--text-dim)', flex: 1 }}>
            {sp.subtitle}
          </p>
          <div
            style={{
              paddingTop: 12,
              borderTop: '1px solid rgba(255,255,255,0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '0.82rem',
              fontWeight: 600,
              color: '#7dd3fc',
            }}
          >
            <span>{sp.cta}</span>
            <ExternalLink size={14} />
          </div>
        </div>
      </a>
    );
  }

  return (
    <a
      href={sp.url}
      target="_blank"
      rel="noopener noreferrer"
      className="liquid-glass"
      style={{
        borderRadius: 18,
        padding: '14px 18px',
        textDecoration: 'none',
        color: 'inherit',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 14,
        background:
          'linear-gradient(135deg, rgba(56,189,248,0.1) 0%, rgba(139,92,246,0.08) 100%)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span
          style={{
            fontSize: '0.66rem',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            padding: '3px 8px',
            borderRadius: 999,
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.14)',
            color: 'var(--text-muted)',
          }}
        >
          Ad
        </span>
        <div>
          <div className="font-heading" style={{ fontSize: '0.95rem', fontWeight: 600 }}>
            {sp.title}
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>{sp.subtitle}</div>
        </div>
      </div>

      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          fontSize: '0.82rem',
          fontWeight: 600,
          color: '#7dd3fc',
        }}
      >
        {sp.cta} <ExternalLink size={13} />
      </span>
    </a>
  );
}
