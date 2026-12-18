import { useEffect, useRef, useState } from 'react';
import type { TierFilter, ViewMode } from '../types/dxf';
import { HERO_LASER_IMG_URL } from '../utils/catalogLogic';
import { pulseElement } from './StencilSvg';

interface HeroProps {
  activeView: ViewMode;
  onSwitchView: (view: ViewMode) => void;
  onOpenTierMenu: (tier: TierFilter) => void;
  onShowToast: (msg: string) => void;
}

export function Hero({ activeView, onSwitchView, onOpenTierMenu, onShowToast }: HeroProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [laserBoosted, setLaserBoosted] = useState(false);
  const boostTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (boostTimerRef.current) {
        window.clearTimeout(boostTimerRef.current);
      }
    };
  }, []);

  const triggerHeroLaserBoost = () => {
    setLaserBoosted(true);
    onShowToast('Laser scan boosted');
    if (boostTimerRef.current) {
      window.clearTimeout(boostTimerRef.current);
    }
    boostTimerRef.current = window.setTimeout(() => {
      setLaserBoosted(false);
    }, 2400);
  };

  return (
    <section className="hero" id="top">
      <div className="site-container hero-grid">
        <div className="reveal visible">
          <div className="eyebrow">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <circle cx="12" cy="12" r="3" />
              <path d="M12 2v3m0 14v3M2 12h3m14 0h3" />
            </svg>
            <span>GUJAR KHAN • RAWALPINDI • WORLDWIDE DXF</span>
          </div>

          <h1 className="hero-title">Ahsan Murtaza CNC DXF Files &amp; Metal Laser Art</h1>
          <div className="hero-urdu urdu">احسن مرتضیٰ سی این سی ڈی ایکس ایف فائلیں، کسٹم فائلیں اور میٹل لیزر آرٹ</div>

          <div className="mode-switcher" role="tablist" aria-label="Workspace Mode">
            <button
              type="button"
              role="tab"
              aria-selected={activeView === 'catalog'}
              className={`mode-tab ${activeView === 'catalog' ? 'active' : ''}`}
              id="tabCatalog"
              onClick={(e) => {
                pulseElement(e.currentTarget);
                onSwitchView('catalog');
              }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
              </svg>
              <span>Ready DXF Catalog</span>
              <span className="urdu" style={{ fontSize: '0.82rem' }}>
                تیار فائلیں
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeView === 'custom'}
              className={`mode-tab ${activeView === 'custom' ? 'active' : ''}`}
              id="tabCustom"
              onClick={(e) => {
                pulseElement(e.currentTarget);
                onSwitchView('custom');
              }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
              </svg>
              <span>Custom DXF Order</span>
              <span className="urdu" style={{ fontSize: '0.82rem' }}>
                کسٹم ڈی ایکس ایف
              </span>
            </button>
          </div>

          <div className="hero-cta-row">
            <button
              type="button"
              className="laser-btn btn-free"
              onClick={(e) => {
                pulseElement(e.currentTarget);
                onOpenTierMenu('free');
              }}
            >
              <span className="btn-top">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14" />
                </svg>
                <span>Free DXF Menu</span>
              </span>
              <span className="urdu">مفت ڈی ایکس ایف فائلیں</span>
            </button>

            <button
              type="button"
              className="laser-btn btn-primary"
              onClick={(e) => {
                pulseElement(e.currentTarget);
                onOpenTierMenu('paid');
              }}
            >
              <span className="btn-top">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l7.1-1.01L12 2z" />
                </svg>
                <span>Paid DXF Menu</span>
              </span>
              <span className="urdu">پیڈ ڈی ایکس ایف فائلیں</span>
            </button>

            <button
              type="button"
              className="laser-btn btn-secondary"
              onClick={(e) => {
                pulseElement(e.currentTarget);
                onSwitchView('custom');
              }}
            >
              <span className="btn-top">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                <span>Order Custom DXF</span>
              </span>
              <span className="urdu">لکھا ہوا کسٹم ڈی ایکس ایف</span>
            </button>
          </div>
        </div>

        <button
          type="button"
          className={`hero-preview glass reveal zoom-in visible text-left ${laserBoosted ? 'boost' : ''}`}
          id="heroPreviewCard"
          onClick={triggerHeroLaserBoost}
          aria-label="Fiber Laser Cutting Preview — click to boost laser scan"
        >
          <div className="laser-sweep-line" />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', width: '100%' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--amber-bright)', letterSpacing: '0.08em' }}>
              FIBER LASER CUTTING PREVIEW
            </span>
            <span style={{ fontSize: '0.76rem', color: 'var(--muted)' }}>.DXF / .CDR / .SVG</span>
          </div>

          <div className="laser-machine-box" style={{ width: '100%' }}>
            {!heroImgFailed ? (
              <img
                id="heroLaserImg"
                className="laser-machine-img"
                src={HERO_LASER_IMG_URL}
                alt="CNC Fiber Laser Cutting Machine cutting intricate metal art"
                loading="eager"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
              />
            ) : (
              <svg
                id="heroLaserFallbackSvg"
                viewBox="0 0 320 220"
                aria-label="CNC Laser Cutting Preview"
                style={{ display: 'block', width: '100%', height: '100%', background: '#f4f1ea', padding: '12px' }}
              >
                <rect x="20" y="20" width="280" height="180" rx="14" fill="none" stroke="#080a0f" strokeWidth="6" />
                <circle cx="160" cy="110" r="56" fill="#080a0f" />
                <circle cx="160" cy="110" r="40" fill="#f4f1ea" />
                <path d="M160 54 L174 96 L216 110 L174 124 L160 166 L146 124 L104 110 L146 96 Z" fill="#080a0f" />
                <circle cx="160" cy="110" r="13" fill="#e09f3e" stroke="#080a0f" strokeWidth="4" />
              </svg>
            )}
            <div className="laser-spark-overlay" aria-hidden="true" />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px', fontSize: '0.84rem', width: '100%' }}>
            <span className="meta">Direct WhatsApp: 03055330894</span>
            <span style={{ color: 'var(--emerald-free)', fontWeight: 700 }}>Live Laser Pulse · Click to Boost</span>
          </div>
        </button>
      </div>
    </section>
  );
}
