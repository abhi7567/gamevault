import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Plus,
  Gamepad2,
  Lock,
  LogOut,
  Download,
  ArrowUpRight,
  DollarSign,
} from 'lucide-react';
import AppCard from './components/AppCard';
import DetailModal from './components/DetailModal';
import UploadModal from './components/UploadModal';
import AdminLoginModal from './components/AdminLoginModal';
import AdSlot from './components/AdSlot';
import AdSettingsModal from './components/AdSettingsModal';
import NewsSection from './components/NewsSection';
import NewsModal from './components/NewsModal';
import PublishNewsModal from './components/PublishNewsModal';
import CornerVideoAd from './components/CornerVideoAd';

const TYPE_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'game', label: 'Games' },
  { id: 'app', label: 'Apps' },
];

const PLATFORM_FILTERS = [
  'All Platforms',
  'Android APK',
  'Windows EXE',
  'Cross-Platform',
  'Web / ZIP',
];

export default function App() {
  const [activeTab, setActiveTab] = useState('store');
  const [apps, setApps] = useState([]);
  const [news, setNews] = useState([]);
  const [adConfig, setAdConfig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [platformFilter, setPlatformFilter] = useState('All Platforms');
  const [selectedApp, setSelectedApp] = useState(null);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [publishNewsOpen, setPublishNewsOpen] = useState(false);
  const [adsOpen, setAdsOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [adminToken, setAdminToken] = useState(() => localStorage.getItem('vault_admin_token') || '');
  const [isAdmin, setIsAdmin] = useState(false);
  const [toast, setToast] = useState('');
  const [heroSpot, setHeroSpot] = useState({ x: 50, y: 50, active: false });

  useEffect(() => {
    Promise.all([
      fetch('/api/apps').then((r) => (r.ok ? r.json() : [])),
      fetch('/api/news').then((r) => (r.ok ? r.json() : [])),
      fetch('/api/ads').then((r) => (r.ok ? r.json() : null)),
    ])
      .then(([appsData, newsData, adsData]) => {
        setApps(appsData);
        setNews(newsData);
        setAdConfig(adsData);
      })
      .catch((err) => console.error('Failed to load:', err))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!adminToken) {
      setIsAdmin(false);
      return;
    }
    fetch('/api/admin/verify', {
      headers: { Authorization: `Bearer ${adminToken}` },
    })
      .then((res) => (res.ok ? res.json() : { isAdmin: false }))
      .then((data) => {
        if (!data.isAdmin) {
          localStorage.removeItem('vault_admin_token');
          setAdminToken('');
        }
        setIsAdmin(Boolean(data.isAdmin));
      })
      .catch(() => setIsAdmin(false));
  }, [adminToken]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        if (!isAdmin) setLoginOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isAdmin]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const handleAdminSuccess = (token) => {
    localStorage.setItem('vault_admin_token', token);
    setAdminToken(token);
    setIsAdmin(true);
    showToast('Admin mode unlocked');
  };

  const handleLogout = async () => {
    if (adminToken) {
      await fetch('/api/admin/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${adminToken}` },
      }).catch(() => {});
    }
    localStorage.removeItem('vault_admin_token');
    setAdminToken('');
    setIsAdmin(false);
    setUploadOpen(false);
    setAdsOpen(false);
    showToast('Logged out');
  };

  const filteredApps = useMemo(() => {
    return apps.filter((item) => {
      if (typeFilter !== 'all' && item.type !== typeFilter) return false;
      if (platformFilter !== 'All Platforms' && item.platform !== platformFilter) {
        return false;
      }
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        const match =
          item.title.toLowerCase().includes(q) ||
          item.developer.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [apps, typeFilter, platformFilter, search]);

  const spotlight = apps[0] || null;
  const spotAccent = spotlight?.accent || '#38bdf8';
  const showGridAd = Boolean(adConfig?.enabled && adConfig?.placements?.grid && filteredApps.length > 0);
  const showFooterAd = Boolean(adConfig?.enabled && adConfig?.placements?.footerBanner);

  return (
    <>
      <div className="ambient-bg">
        <div className="ambient-blob blob-a" />
        <div className="ambient-blob blob-b" />
        <div className="ambient-blob blob-c" />
      </div>

      {/* Floating Liquid Glass Navbar */}
      <header style={{ position: 'sticky', top: 16, zIndex: 40, padding: '0 16px' }}>
        <div
          className="liquid-glass container"
          style={{
            borderRadius: 999,
            padding: '8px 14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 14,
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              onClick={() => setActiveTab('store')}
              style={{ display: 'flex', alignItems: 'center', gap: 10, paddingLeft: 6, cursor: 'pointer' }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 11,
                  background: 'linear-gradient(135deg, rgba(56,189,248,0.28), rgba(139,92,246,0.28))',
                  border: '1px solid rgba(255, 255, 255, 0.25)',
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Gamepad2 size={18} strokeWidth={1.9} />
              </div>
              <span className="font-heading" style={{ fontSize: '1.08rem', fontWeight: 700, letterSpacing: '0.02em' }}>
                VAULT
              </span>
            </div>

            <nav
              style={{
                display: 'inline-flex',
                padding: 3,
                borderRadius: 999,
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              <button
                onClick={() => setActiveTab('store')}
                className={`glass-pill ${activeTab === 'store' ? 'active' : ''}`}
                style={{ padding: '5px 13px', fontSize: '0.82rem' }}
              >
                Store
              </button>
              <button
                onClick={() => setActiveTab('news')}
                className={`glass-pill ${activeTab === 'news' ? 'active' : ''}`}
                style={{ padding: '5px 13px', fontSize: '0.82rem' }}
              >
                News
              </button>
            </nav>
          </div>

          <div style={{ position: 'relative', flex: '1 1 220px', maxWidth: 360 }}>
            <Search
              size={15}
              color="rgba(244, 245, 247, 0.45)"
              style={{
                position: 'absolute',
                left: 14,
                top: '50%',
                transform: 'translateY(-50%)',
                pointerEvents: 'none',
              }}
            />
            <input
              className="glass-input"
              placeholder="Search games or apps..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                borderRadius: 999,
                padding: '8px 16px 8px 36px',
                fontSize: '0.86rem',
              }}
            />
          </div>

          {isAdmin && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <button className="btn-secondary" onClick={() => setAdsOpen(true)} title="Ad Monetization">
                <DollarSign size={15} />
                Ads
              </button>
              <button className="btn-primary" onClick={() => setUploadOpen(true)}>
                <Plus size={16} />
                Upload
              </button>
              <button
                className="btn-secondary"
                onClick={handleLogout}
                title="Admin Logout"
                style={{ padding: 9, borderRadius: '50%' }}
              >
                <LogOut size={15} />
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="container" style={{ paddingTop: 28, paddingBottom: 42, minHeight: 'calc(100vh - 110px)' }}>
        {activeTab === 'news' ? (
          <NewsSection
            news={news}
            search={search}
            isAdmin={isAdmin}
            adConfig={adConfig}
            onSelectArticle={setSelectedArticle}
            onOpenPublish={() => setPublishNewsOpen(true)}
          />
        ) : (
          <>
        {/* Sleek Featured Game/App Spotlight */}
        {spotlight && !search && typeFilter === 'all' && platformFilter === 'All Platforms' && (
          <section
            className="liquid-glass"
            onClick={() => setSelectedApp(spotlight)}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              setHeroSpot({
                x: ((e.clientX - rect.left) / rect.width) * 100,
                y: ((e.clientY - rect.top) / rect.height) * 100,
                active: true,
              });
            }}
            onMouseLeave={() => setHeroSpot((s) => ({ ...s, active: false }))}
            style={{
              borderRadius: 28,
              padding: '30px 28px',
              marginBottom: 30,
              overflow: 'hidden',
              cursor: 'pointer',
              background: `radial-gradient(circle at 88% 25%, ${spotAccent}38, transparent 52%), linear-gradient(155deg, rgba(255,255,255,0.095) 0%, rgba(255,255,255,0.03) 100%)`,
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                pointerEvents: 'none',
                opacity: heroSpot.active ? 1 : 0,
                transition: 'opacity 0.3s ease',
                background: `radial-gradient(460px circle at ${heroSpot.x}% ${heroSpot.y}%, rgba(255,255,255,0.12), transparent 65%)`,
              }}
            />

            <div
              style={{
                position: 'relative',
                zIndex: 2,
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 24,
              }}
            >
              <div style={{ maxWidth: 620 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.09em',
                      padding: '4px 11px',
                      borderRadius: 999,
                      background: `${spotAccent}24`,
                      border: `1px solid ${spotAccent}55`,
                      color: spotAccent,
                    }}
                  >
                    Featured {spotlight.type}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {spotlight.platform} · {spotlight.version}
                  </span>
                </div>

                <h1
                  className="font-heading"
                  style={{
                    fontSize: 'clamp(1.85rem, 3.6vw, 2.75rem)',
                    fontWeight: 700,
                    lineHeight: 1.12,
                    marginBottom: 10,
                  }}
                >
                  {spotlight.title}
                </h1>

                <p
                  style={{
                    color: 'var(--text-dim)',
                    fontSize: '0.96rem',
                    lineHeight: 1.6,
                    marginBottom: 20,
                  }}
                >
                  {spotlight.description}
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                  <button
                    className="btn-primary"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedApp(spotlight);
                    }}
                  >
                    <Download size={16} />
                    Get {spotlight.size}
                  </button>
                  <span
                    style={{
                      fontSize: '0.84rem',
                      color: 'var(--text-muted)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                    }}
                  >
                    By {spotlight.developer} <ArrowUpRight size={14} />
                  </span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Segmented Liquid Glass Filter Bar */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 14,
            marginBottom: 22,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
            <h2 className="font-heading" style={{ fontSize: '1.35rem', fontWeight: 600 }}>
              Library
            </h2>
            <div
              className="liquid-glass"
              style={{
                borderRadius: 999,
                padding: 4,
                display: 'inline-flex',
                gap: 2,
              }}
            >
              {TYPE_FILTERS.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setTypeFilter(f.id)}
                  className={`glass-pill ${typeFilter === f.id ? 'active' : ''}`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <select
            className="glass-input"
            value={platformFilter}
            onChange={(e) => setPlatformFilter(e.target.value)}
            style={{
              width: 'auto',
              borderRadius: 999,
              padding: '9px 16px',
              fontSize: '0.85rem',
              cursor: 'pointer',
            }}
          >
            {PLATFORM_FILTERS.map((plat) => (
              <option key={plat} value={plat}>
                {plat}
              </option>
            ))}
          </select>
        </div>

        {/* Grid */}
        {loading ? (
          <div
            className="liquid-glass"
            style={{ borderRadius: 22, padding: 48, textAlign: 'center', color: 'var(--text-dim)' }}
          >
            Loading...
          </div>
        ) : filteredApps.length === 0 ? (
          <div
            className="liquid-glass"
            style={{ borderRadius: 22, padding: 52, textAlign: 'center' }}
          >
            <p style={{ fontSize: '1rem', fontWeight: 500, marginBottom: 6 }}>No builds found</p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: isAdmin ? 18 : 0 }}>
              Try adjusting your search or filter.
            </p>
            {isAdmin && (
              <button className="btn-primary" onClick={() => setUploadOpen(true)}>
                <Plus size={16} />
                Upload Build
              </button>
            )}
          </div>
        ) : (
          <section
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(295px, 1fr))',
              gap: 18,
            }}
          >
            {filteredApps.map((item, idx) => (
              <React.Fragment key={item.id}>
                <AppCard item={item} onSelect={setSelectedApp} />
                {showGridAd && idx === 2 && (
                  <AdSlot
                    variant="card"
                    html={adConfig?.codes?.gridHtml}
                    sponsor={adConfig?.sponsor}
                  />
                )}
              </React.Fragment>
            ))}
            {showGridAd && filteredApps.length <= 2 && (
              <AdSlot
                variant="card"
                html={adConfig?.codes?.gridHtml}
                sponsor={adConfig?.sponsor}
              />
            )}
          </section>
        )}
          </>
        )}

        {/* Bottom Leaderboard Ad */}
        {showFooterAd && (
          <div style={{ marginTop: 28 }}>
            <AdSlot
              variant="banner"
              html={adConfig?.codes?.footerBannerHtml}
              sponsor={adConfig?.sponsor}
            />
          </div>
        )}
      </main>

      {/* Discreet Footer with Admin Trigger */}
      <footer
        className="container"
        style={{
          paddingBottom: 28,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '0.78rem',
          color: 'var(--text-muted)',
        }}
      >
        <span>VAULT</span>
        {!isAdmin && (
          <button
            onClick={() => setLoginOpen(true)}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-muted)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              fontSize: '0.78rem',
              cursor: 'pointer',
            }}
          >
            <Lock size={12} />
            Admin
          </button>
        )}
      </footer>

      <DetailModal
        item={selectedApp}
        onClose={() => setSelectedApp(null)}
        isAdmin={isAdmin}
        adminToken={adminToken}
        adConfig={adConfig}
        onDownloaded={(updated) => {
          setApps((prev) => prev.map((a) => (a.id === updated.id ? updated : a)));
          setSelectedApp(updated);
        }}
        onDeleted={(id) => {
          setApps((prev) => prev.filter((a) => a.id !== id));
          showToast('Removed from Vault');
        }}
      />

      <NewsModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        isAdmin={isAdmin}
        adminToken={adminToken}
        adConfig={adConfig}
        onDeleted={(id) => {
          setNews((prev) => prev.filter((n) => n.id !== id));
          showToast('Article deleted');
        }}
      />

      <CornerVideoAd adConfig={adConfig} />

      {isAdmin && (
        <>
          <UploadModal
            isOpen={uploadOpen}
            onClose={() => setUploadOpen(false)}
            adminToken={adminToken}
            onUploaded={(created) => {
              setApps((prev) => [created, ...prev]);
              showToast(`Published "${created.title}"`);
            }}
          />
          <PublishNewsModal
            isOpen={publishNewsOpen}
            onClose={() => setPublishNewsOpen(false)}
            adminToken={adminToken}
            onPublished={(created) => {
              setNews((prev) => [created, ...prev]);
              showToast('News article published');
            }}
          />
          <AdSettingsModal
            isOpen={adsOpen}
            onClose={() => setAdsOpen(false)}
            adConfig={adConfig}
            adminToken={adminToken}
            onSaved={(updated) => {
              setAdConfig(updated);
              showToast('Ad settings saved');
            }}
          />
        </>
      )}

      <AdminLoginModal
        isOpen={loginOpen}
        onClose={() => setLoginOpen(false)}
        onSuccess={handleAdminSuccess}
      />

      {toast && (
        <div
          className="liquid-glass-modal"
          style={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            zIndex: 90,
            padding: '10px 18px',
            borderRadius: 999,
            fontSize: '0.86rem',
            fontWeight: 500,
          }}
        >
          {toast}
        </div>
      )}
    </>
  );
}
