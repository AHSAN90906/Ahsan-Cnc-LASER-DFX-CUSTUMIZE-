import type { StencilKind } from '../types/dxf';

export function StencilSvg({ type = 'frame' }: { type?: StencilKind }) {
  return (
    <svg viewBox="0 0 300 190" aria-hidden="true">
      {type === 'calligraphy' && (
        <>
          <circle cx="150" cy="95" r="56" fill="none" stroke="#080a0f" strokeWidth="8" />
          <path d="M92 95 Q150 38 208 95 Q150 152 92 95 Z" fill="#080a0f" />
        </>
      )}
      {type === 'jali' && (
        <>
          <rect x="65" y="22" width="170" height="146" rx="12" fill="none" stroke="#080a0f" strokeWidth="8" />
          <path d="M150 22 V168 M65 95 H235" stroke="#080a0f" strokeWidth="6" />
        </>
      )}
      {type === 'frame' && (
        <>
          <polygon points="150,24 238,95 150,166 62,95" fill="none" stroke="#080a0f" strokeWidth="8" />
          <circle cx="150" cy="95" r="30" fill="#080a0f" />
        </>
      )}
      {type === 'animal' && (
        <path
          d="M62 132 L106 94 L148 92 L182 54 L208 62 L192 96 L232 118 L216 154 L198 154 L202 124 L162 126 L146 158 L128 158 L134 124 L92 126 L78 156 L62 154 Z"
          fill="#080a0f"
        />
      )}
      {type === 'bundle' && (
        <>
          <rect x="44" y="34" width="96" height="122" rx="8" fill="#080a0f" />
          <rect x="102" y="24" width="96" height="122" rx="8" fill="#f4f1ea" stroke="#080a0f" strokeWidth="7" />
        </>
      )}
    </svg>
  );
}

export function SocialIcon({ kind }: { kind: 'whatsapp' | 'tiktok' | 'instagram' | 'facebook' }) {
  if (kind === 'whatsapp') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.52 3.48A11.82 11.82 0 0 0 12.07 0C5.5 0 .16 5.34.16 11.91c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.88 11.88 0 0 0 5.77 1.47h.01c6.57 0 11.91-5.34 11.91-11.91 0-3.18-1.24-6.17-3.47-8.43zm-8.45 18.33h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.23c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 7c0 5.45-4.44 9.89-9.89 9.89zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.5s1.07 2.9 1.22 3.1c.15.2 2.11 3.22 5.11 4.52.71.31 1.27.49 1.7.63.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z" />
      </svg>
    );
  }
  if (kind === 'tiktok') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
      </svg>
    );
  }
  if (kind === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
    </svg>
  );
}

export function SocialLinksRow({
  links,
  ariaLabel,
}: {
  links: { whatsapp: string; tiktok: string; instagram: string; facebook: string };
  ariaLabel: string;
}) {
  const entries: Array<{ key: 'whatsapp' | 'tiktok' | 'instagram' | 'facebook'; label: string; url: string }> = [
    { key: 'whatsapp', label: 'WhatsApp', url: links.whatsapp },
    { key: 'tiktok', label: 'TikTok', url: links.tiktok },
    { key: 'instagram', label: 'Instagram', url: links.instagram },
    { key: 'facebook', label: 'Facebook', url: links.facebook },
  ];

  return (
    <div className="social-row" aria-label={ariaLabel}>
      {entries.map((e) => (
        <a
          key={e.key}
          className={`social-btn social-${e.key}`}
          href={e.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <SocialIcon kind={e.key} />
          <span>{e.label}</span>
        </a>
      ))}
    </div>
  );
}

export function pulseElement(target: HTMLElement | null) {
  if (!target) return;
  target.classList.remove('btn-pulse');
  void target.offsetWidth;
  target.classList.add('btn-pulse');
}
