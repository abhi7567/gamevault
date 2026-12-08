import React, { useEffect, useState } from 'react';
import { X, Download, Trash2, Check, Gamepad2, AppWindow, Package, Clock } from 'lucide-react';
import AdSlot from './AdSlot';

export default function DetailModal({
  item,
  onClose,
  onDownloaded,
  onDeleted,
  isAdmin,
  adminToken,
  adConfig,
}) {
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [gateSeconds, setGateSeconds] = useState(null);

  useEffect(() => {
    setGateSeconds(null);
    setDownloaded(false);
  }, [item?.id]);

  useEffect(() => {
    if (gateSeconds === null || gateSeconds <= 0) return;
    const timer = setTimeout(() => {
      setGateSeconds((s) => (s !== null ? s - 1 : null));
    }, 1000);
    return () => clearTimeout(timer);
  }, [gateSeconds]);

  useEffect(() => {
    if (gateSeconds === 0) {
      executeDownload();
    }
  }, [gateSeconds]);

  if (!item) return null;
  const Icon = item.type === 'game' ? Gamepad2 : AppWindow;
  const useGate =
    Boolean(adConfig?.enabled) &&
    Boolean(adConfig?.placements?.downloadGate) &&
    (adConfig?.countdownSeconds ?? 0) > 0;

  const executeDownload = async () => {
    setDownloading(true);
    try {
      const res = await fetch(`/api/apps/${item.id}/download`, { method: 'POST' });
      if (res.ok) {
        const updated = await res.json();
        onDownloaded(updated);
      }
      if (item.buildUrl) {
        const link = document.createElement('a');
        link.href = item.buildUrl;
        link.download = item.buildName || `${item.title}.zip`;
        document.body.appendChild(link);
        link.click();
        link.remove();
      }
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 2600);
    } finally {
      setDownloading(false);
      setGateSeconds(null);
    }
  };

  const handleDownloadClick = () => {
    if (useGate && gateSeconds === null) {
      setGateSeconds(adConfig.countdownSeconds);
      return;
    }
    if (gateSeconds === null) {
      executeDownload();
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      const res = await fetch(`/api/apps/${item.id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (res.ok) {
        onDeleted(item.id);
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
        zIndex: 60,
        background: 'rgba(4, 5, 9, 0.74)',
        backdropFilter: 'blur(12px)',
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
          maxHeight: '90vh',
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

        {/* Top info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 22, paddingRight: 40 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 20,
              background: 'rgba(255, 255, 255, 0.07)',
              border: '1px solid rgba(255, 255, 255, 0.18)',
              boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.28)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              flexShrink: 0,
            }}
          >
            {item.iconUrl ? (
              <img src={item.iconUrl} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <Icon size={32} strokeWidth={1.6} color="rgba(244, 245, 247, 0.85)" />
            )}
          </div>

          <div>
            <h2 className="font-heading" style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: 4 }}>
              {item.title}
            </h2>
            <p style={{ color: 'var(--text-dim)', fontSize: '0.88rem' }}>
              {item.developer} · {item.category} · {item.platform}
            </p>
          </div>
        </div>

        {/* Clean metadata row */}
        <div
          className="liquid-glass"
          style={{
            borderRadius: 16,
            padding: '12px 16px',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 12,
            marginBottom: 20,
          }}
        >
          <div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: 2 }}>Version</div>
            <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{item.version}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: 2 }}>Size</div>
            <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{item.size}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: 2 }}>Downloads</div>
            <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{(item.downloads || 0).toLocaleString()}</div>
          </div>
        </div>

        {/* Screenshots */}
        {item.screenshots && item.screenshots.length > 0 && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
              gap: 10,
              marginBottom: 20,
            }}
          >
            {item.screenshots.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`${item.title} ${i + 1}`}
                style={{
                  width: '100%',
                  height: 135,
                  objectFit: 'cover',
                  borderRadius: 14,
                  border: '1px solid rgba(255,255,255,0.12)',
                }}
              />
            ))}
          </div>
        )}

        {/* Description */}
        <p style={{ lineHeight: 1.65, color: 'var(--text-dim)', fontSize: '0.92rem', marginBottom: 20 }}>
          {item.description}
        </p>

        {/* Pre-Download Ad Gate */}
        {gateSeconds !== null && gateSeconds > 0 && (
          <div style={{ marginBottom: 20 }}>
            <AdSlot
              variant="banner"
              html={adConfig?.codes?.downloadGateHtml}
              sponsor={adConfig?.sponsor}
            />
          </div>
        )}

        {/* Build filename */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontSize: '0.82rem',
            color: 'var(--text-muted)',
            marginBottom: 20,
          }}
        >
          <Package size={15} />
          <span>{item.buildName || `${item.title}.apk`}</span>
        </div>

        {/* Actions */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: isAdmin ? 'space-between' : 'flex-end',
            gap: 12,
          }}
        >
          {isAdmin && (
            <button
              className="btn-secondary"
              onClick={handleDelete}
              disabled={deleting}
              style={{ color: '#fda4af', borderColor: 'rgba(244,63,94,0.25)' }}
            >
              <Trash2 size={15} />
              {deleting ? 'Removing...' : 'Remove'}
            </button>
          )}

          <button
            className="btn-primary"
            onClick={handleDownloadClick}
            disabled={downloading || (gateSeconds !== null && gateSeconds > 0)}
            style={{ padding: '10px 24px' }}
          >
            {gateSeconds !== null && gateSeconds > 0 ? (
              <>
                <Clock size={16} />
                Preparing link ({gateSeconds}s)...
              </>
            ) : downloaded ? (
              <>
                <Check size={16} />
                {item.buildUrl ? 'Started' : 'Recorded'}
              </>
            ) : (
              <>
                <Download size={16} />
                {downloading ? 'Preparing...' : 'Download'}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
