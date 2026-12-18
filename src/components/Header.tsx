import { useState } from 'react';
import type { SocialLinks, TierFilter, ViewMode } from '../types/dxf';
import { BRAND_LOGO_URL } from '../utils/catalogLogic';
import { SocialLinksRow, pulseElement } from './StencilSvg';

interface HeaderProps {
  socialLinks: SocialLinks;
  onSwitchView: (view: ViewMode) => void;
  onOpenTierMenu: (tier: TierFilter) => void;
}

export function Header({ socialLinks, onSwitchView, onOpenTierMenu }: HeaderProps) {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <>
      <div className="top-social-bar">
        <div className="site-container top-social-inner">
          <div className="meta">
            Direct CNC &amp; DXF Support: <strong>03055330894</strong> • Gujar Khan &amp; Rawalpindi
          </div>
          <SocialLinksRow links={socialLinks} ariaLabel="Top Social Media Links" />
        </div>
      </div>

      <header className="site-header">
        <div className="site-container nav-inner">
          <a
            href="#top"
            className="brand"
            onClick={(e) => {
              e.preventDefault();
              onSwitchView('catalog');
            }}
          >
            <div className="brand-badge" title="DXF Custom Files Logo">
              {!logoFailed ? (
                <img
                  src={BRAND_LOGO_URL}
                  alt="DXF Custom Files Logo"
                  loading="eager"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoFailed(true)}
                />
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="#080a0f" strokeWidth="2.1" aria-hidden="true">
                  <path d="M12 2L20 7V17L12 22L4 17V7L12 2Z" />
                  <path d="M12 7V17M7 10L17 14" />
                </svg>
              )}
            </div>
            <div>
              <div className="font-display" style={{ fontWeight: 700, fontSize: '1.15rem', color: 'var(--ivory)' }}>
                DXF Custom Files
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--amber-bright)', letterSpacing: '0.06em' }}>
                AHSAN MURTAZA CNC STUDIO
              </div>
            </div>
          </a>

          <nav className="nav-actions" aria-label="Primary actions">
            <button
              type="button"
              className="laser-btn btn-free"
              onClick={(e) => {
                pulseElement(e.currentTarget);
                onOpenTierMenu('free');
              }}
              style={{ padding: '9px 14px', borderRadius: '10px', fontSize: '0.84rem' }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14" />
              </svg>
              <span>Free DXF</span>
              <span className="urdu" style={{ fontSize: '0.74rem' }}>
                مفت
              </span>
            </button>

            <button
              type="button"
              className="laser-btn btn-secondary"
              onClick={(e) => {
                pulseElement(e.currentTarget);
                onOpenTierMenu('paid');
              }}
              style={{ padding: '9px 14px', borderRadius: '10px', fontSize: '0.84rem' }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l7.1-1.01L12 2z" />
              </svg>
              <span>Paid DXF</span>
              <span className="urdu" style={{ fontSize: '0.74rem' }}>
                پیڈ
              </span>
            </button>

            <button
              type="button"
              className="laser-btn btn-primary"
              onClick={(e) => {
                pulseElement(e.currentTarget);
                onSwitchView('custom');
              }}
              style={{ padding: '10px 16px', borderRadius: '10px', fontSize: '0.86rem' }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
              </svg>
              <span>Order DXF / کسٹم</span>
            </button>
          </nav>
        </div>
      </header>
    </>
  );
}
