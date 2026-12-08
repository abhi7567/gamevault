import React, { useState, useEffect } from 'react';
import { X, DollarSign, Save } from 'lucide-react';

export default function AdSettingsModal({ isOpen, onClose, adConfig, adminToken, onSaved }) {
  const [form, setForm] = useState(adConfig);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (adConfig) setForm(adConfig);
  }, [adConfig]);

  if (!isOpen || !form) return null;

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/ads', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        const updated = await res.json();
        onSaved(updated);
        onClose();
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 80,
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
          maxWidth: 640,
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
          <DollarSign size={20} color="#7dd3fc" />
          <h2 className="font-heading" style={{ fontSize: '1.35rem', fontWeight: 600 }}>
            Ad Monetization
          </h2>
        </div>
        <p style={{ color: 'var(--text-dim)', fontSize: '0.86rem', marginBottom: 20 }}>
          Paste Google AdSense, Adsterra, Monetag, or custom sponsor banners.
        </p>

        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Global & Countdown */}
          <div
            className="liquid-glass"
            style={{
              borderRadius: 16,
              padding: 16,
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: 14,
              alignItems: 'center',
            }}
          >
            <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', fontSize: '0.9rem', fontWeight: 500 }}>
              <input
                type="checkbox"
                checked={form.enabled}
                onChange={(e) => setForm({ ...form, enabled: e.target.checked })}
                style={{ width: 17, height: 17, accentColor: '#38bdf8' }}
              />
              Enable Ads Globally
            </label>

            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', color: 'var(--text-dim)', marginBottom: 5 }}>
                Download Gate Countdown (seconds)
              </label>
              <select
                className="glass-input"
                value={form.countdownSeconds}
                onChange={(e) => setForm({ ...form, countdownSeconds: Number(e.target.value) })}
              >
                <option value={0}>0s (Instant)</option>
                <option value={3}>3 seconds</option>
                <option value={5}>5 seconds (Recommended)</option>
                <option value={8}>8 seconds</option>
                <option value={10}>10 seconds</option>
              </select>
            </div>
          </div>

          {/* Placement Toggles */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
            {[
              { key: 'grid', label: 'In-Grid Native Ad' },
              { key: 'downloadGate', label: 'Download Gate Ad' },
              { key: 'footerBanner', label: 'Bottom Banner Ad' },
              { key: 'cornerVideo', label: 'Corner Video Ad' },
            ].map((p) => (
              <label
                key={p.key}
                className="liquid-glass"
                style={{
                  borderRadius: 999,
                  padding: '8px 14px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: '0.84rem',
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  checked={Boolean(form.placements?.[p.key])}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      placements: { ...form.placements, [p.key]: e.target.checked },
                    })
                  }
                  style={{ accentColor: '#38bdf8' }}
                />
                {p.label}
              </label>
            ))}
          </div>

          {/* Ad Network HTML/Script Codes */}
          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-dim)', marginBottom: 5 }}>
              Download Gate Ad HTML / Script (Highest Earning)
            </label>
            <textarea
              className="glass-input"
              rows={2}
              placeholder="Paste AdSense <ins> or Adsterra / Monetag HTML code..."
              value={form.codes?.downloadGateHtml || ''}
              onChange={(e) =>
                setForm({ ...form, codes: { ...form.codes, downloadGateHtml: e.target.value } })
              }
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-dim)', marginBottom: 5 }}>
              In-Grid Card Ad HTML / Script
            </label>
            <textarea
              className="glass-input"
              rows={2}
              placeholder="Paste native/card ad script..."
              value={form.codes?.gridHtml || ''}
              onChange={(e) =>
                setForm({ ...form, codes: { ...form.codes, gridHtml: e.target.value } })
              }
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-dim)', marginBottom: 5 }}>
              Bottom Banner Ad HTML / Script
            </label>
            <textarea
              className="glass-input"
              rows={2}
              placeholder="Paste 728x90 / responsive banner script..."
              value={form.codes?.footerBannerHtml || ''}
              onChange={(e) =>
                setForm({ ...form, codes: { ...form.codes, footerBannerHtml: e.target.value } })
              }
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-dim)', marginBottom: 5 }}>
              Corner Video Ad HTML / VAST Script
            </label>
            <textarea
              className="glass-input"
              rows={2}
              placeholder="Paste VAST / Outstream video ad script..."
              value={form.codes?.cornerVideoHtml || ''}
              onChange={(e) =>
                setForm({ ...form, codes: { ...form.codes, cornerVideoHtml: e.target.value } })
              }
            />
          </div>

          {/* Direct Sponsor Fallback */}
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 14 }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: 10, color: 'var(--text-dim)' }}>
              Direct Sponsor Card (Used when ad code is empty)
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10 }}>
              <input
                className="glass-input"
                placeholder="Sponsor Title"
                value={form.sponsor?.title || ''}
                onChange={(e) => setForm({ ...form, sponsor: { ...form.sponsor, title: e.target.value } })}
              />
              <input
                className="glass-input"
                placeholder="Target URL (https://...)"
                value={form.sponsor?.url || ''}
                onChange={(e) => setForm({ ...form, sponsor: { ...form.sponsor, url: e.target.value } })}
              />
              <input
                className="glass-input"
                placeholder="Subtitle"
                value={form.sponsor?.subtitle || ''}
                onChange={(e) => setForm({ ...form, sponsor: { ...form.sponsor, subtitle: e.target.value } })}
              />
              <input
                className="glass-input"
                placeholder="CTA Button Text"
                value={form.sponsor?.cta || ''}
                onChange={(e) => setForm({ ...form, sponsor: { ...form.sponsor, cta: e.target.value } })}
              />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 6 }}>
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={saving}>
              <Save size={15} />
              {saving ? 'Saving...' : 'Save Ad Settings'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
