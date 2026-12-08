import React, { useState } from 'react';
import { X, Lock } from 'lucide-react';

export default function AdminLoginModal({ isOpen, onClose, onSuccess }) {
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Invalid passcode');
      }
      const { token } = await res.json();
      setPassword('');
      onSuccess(token);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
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
          maxWidth: 380,
          borderRadius: 24,
          padding: 24,
          position: 'relative',
        }}
      >
        <button
          onClick={onClose}
          className="btn-secondary"
          aria-label="Close"
          style={{ position: 'absolute', top: 18, right: 18, padding: 7, borderRadius: '50%' }}
        >
          <X size={16} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
          <Lock size={18} color="var(--text-dim)" />
          <h2 className="font-heading" style={{ fontSize: '1.2rem', fontWeight: 600 }}>
            Admin Access
          </h2>
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.84rem', marginBottom: 18 }}>
          Enter admin passcode to upload or manage builds.
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <input
            type="password"
            className="glass-input"
            placeholder="Passcode"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoFocus
            required
          />
          {error && <div style={{ color: '#fda4af', fontSize: '0.82rem' }}>{error}</div>}
          <button type="submit" className="btn-primary" disabled={loading} style={{ width: '100%', marginTop: 4 }}>
            {loading ? 'Verifying...' : 'Unlock'}
          </button>
        </form>
      </div>
    </div>
  );
}
