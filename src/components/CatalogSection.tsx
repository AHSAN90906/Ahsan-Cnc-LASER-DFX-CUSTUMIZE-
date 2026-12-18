import type { CategoryFilter, DxfItem, TierFilter } from '../types/dxf';
import { filterAndSortItems, getTierCounts, isFreeItem } from '../utils/catalogLogic';
import { StencilSvg, pulseElement } from './StencilSvg';

interface CatalogSectionProps {
  items: DxfItem[];
  activeTier: TierFilter;
  activeCat: CategoryFilter;
  searchQuery: string;
  onSetTier: (tier: TierFilter) => void;
  onSetCat: (cat: CategoryFilter) => void;
  onSearchChange: (q: string) => void;
  onDownloadFree: (item: DxfItem) => void;
  onOrderPaid: (item: DxfItem) => void;
}

const CATEGORIES: Array<{ value: CategoryFilter; label: string; urdu?: string }> = [
  { value: 'All', label: 'All Categories' },
  { value: 'Free DXF Files', label: 'Free DXF Files', urdu: 'مفت فائلیں' },
  { value: 'Wall Frames', label: 'Wall Frames', urdu: 'وال فریم' },
  { value: 'Islamic Calligraphy', label: 'Islamic Calligraphy', urdu: 'خطاطی' },
  { value: 'Jali Gates & Darwaza', label: 'Jali Gates & Darwaza', urdu: 'جالی اور دروازہ' },
  { value: 'Animals & Nature', label: 'Animals & Nature' },
  { value: 'DXF Bundles', label: 'DXF Bundles' },
];

export function CatalogSection({
  items,
  activeTier,
  activeCat,
  searchQuery,
  onSetTier,
  onSetCat,
  onSearchChange,
  onDownloadFree,
  onOrderPaid,
}: CatalogSectionProps) {
  const counts = getTierCounts(items);
  const filtered = filterAndSortItems(items, activeTier, activeCat, searchQuery);

  const tierSubtitle =
    activeTier === 'free'
      ? 'Free DXF Files Menu — Instant vector download (مفت فائلیں)'
      : activeTier === 'paid'
        ? 'Paid DXF Files Menu — Commercial ready files & WhatsApp orders (پیڈ فائلیں)'
        : 'Showing all ready CNC DXF files';

  return (
    <section id="viewCatalog" className="view-fade" style={{ padding: '14px 0 40px' }}>
      <div className="site-container">
        <div className="tier-menu-bar glass">
          <div className="tier-tabs" role="tablist" aria-label="DXF Price Menu">
            <button
              type="button"
              role="tab"
              aria-selected={activeTier === 'all'}
              className={`tier-tab ${activeTier === 'all' ? 'active' : ''}`}
              data-tier="all"
              onClick={(e) => {
                pulseElement(e.currentTarget);
                onSetTier('all');
              }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <span>All DXF Files</span>
              <span className="tier-count" id="countAll">
                {counts.all}
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTier === 'free'}
              className={`tier-tab ${activeTier === 'free' ? 'active' : ''}`}
              data-tier="free"
              onClick={(e) => {
                pulseElement(e.currentTarget);
                onSetTier('free');
              }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14" />
              </svg>
              <span>Free DXF Files Menu</span>
              <span className="urdu" style={{ fontSize: '0.82rem' }}>
                مفت مینو
              </span>
              <span className="tier-count" id="countFree">
                {counts.free}
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTier === 'paid'}
              className={`tier-tab ${activeTier === 'paid' ? 'active' : ''}`}
              data-tier="paid"
              onClick={(e) => {
                pulseElement(e.currentTarget);
                onSetTier('paid');
              }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l7.1-1.01L12 2z" />
              </svg>
              <span>Paid DXF Files Menu</span>
              <span className="urdu" style={{ fontSize: '0.82rem' }}>
                پیڈ مینو
              </span>
              <span className="tier-count" id="countPaid">
                {counts.paid}
              </span>
            </button>
          </div>
          <div className="meta" id="tierSubtitle">
            {tierSubtitle}
          </div>
        </div>

        <div className="toolbar">
          <div className="search-wrap">
            <span className="search-icon" aria-hidden="true">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </span>
            <label htmlFor="searchInput" className="sr-only">
              Search DXF files
            </label>
            <input
              type="search"
              id="searchInput"
              className="search-input"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search DXF files, wall decoration, metal wall decoration, calligraphy... / تلاش کریں"
            />
          </div>
          <div className="urdu" style={{ color: 'var(--amber-bright)', fontSize: '1.15rem' }}>
            کیٹلاگ
          </div>
        </div>

        <div className="filter-bar" id="filterBar" role="group" aria-label="Category filters">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              type="button"
              className={`filter-tab ${activeCat === cat.value ? 'active' : ''}`}
              onClick={(e) => {
                pulseElement(e.currentTarget);
                onSetCat(cat.value);
              }}
            >
              <span>{cat.label}</span>
              {cat.urdu && <span className="urdu">{cat.urdu}</span>}
            </button>
          ))}
        </div>

        <div className="catalog-grid" id="catalogGrid" data-testid="catalog-grid">
          {filtered.length > 0 ? (
            filtered.map((item) => {
              const free = isFreeItem(item);
              return (
                <article key={item.id} className="product-card glass reveal visible">
                  <div className="preview-box">
                    <span className="badge-format">{item.formats || '.DXF / .CDR / .SVG'}</span>
                    {free ? (
                      <span className="badge-free">FREE DXF · مفت</span>
                    ) : (
                      <span className="badge-paid">PAID DXF · پیڈ</span>
                    )}
                    {item.photo ? (
                      <img src={item.photo} alt={item.title} referrerPolicy="no-referrer" />
                    ) : (
                      <StencilSvg type={item.svg || 'frame'} />
                    )}
                  </div>

                  <div>
                    <div className="meta">{item.category}</div>
                    <h3 style={{ color: 'var(--ivory)', fontSize: '1.08rem', fontWeight: 800, marginTop: '2px' }}>
                      {item.title}
                    </h3>
                    <div className="urdu" style={{ color: 'var(--amber-bright)', fontSize: '0.94rem' }}>
                      {item.urdu || ''}
                    </div>
                  </div>

                  <div className="price-row">
                    <span className={`price ${free ? 'free-txt' : ''}`}>
                      {free ? 'FREE / مفت' : `PKR ${Number(item.price).toLocaleString()}`}
                    </span>
                    {free ? (
                      <button
                        type="button"
                        className="laser-btn btn-free"
                        onClick={(e) => {
                          pulseElement(e.currentTarget);
                          onDownloadFree(item);
                        }}
                        style={{ padding: '9px 14px', borderRadius: '10px', fontSize: '0.84rem' }}
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                          <path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14" />
                        </svg>
                        <span>Download Free DXF</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="laser-btn btn-primary"
                        onClick={(e) => {
                          pulseElement(e.currentTarget);
                          onOrderPaid(item);
                        }}
                        style={{ padding: '9px 15px', borderRadius: '10px', fontSize: '0.86rem' }}
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                          <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                        </svg>
                        <span>Order Paid DXF</span>
                      </button>
                    )}
                  </div>
                </article>
              );
            })
          ) : (
            <p className="meta">No matching DXF designs found in this menu.</p>
          )}
        </div>
      </div>
    </section>
  );
}
