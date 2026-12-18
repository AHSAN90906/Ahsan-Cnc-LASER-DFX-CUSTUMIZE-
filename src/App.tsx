import { useCallback, useEffect, useRef, useState } from 'react';
import { CatalogSection } from './components/CatalogSection';
import { CustomStudio } from './components/CustomStudio';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { OwnerDashboard, OwnerLoginModal } from './components/OwnerStudio';
import { ReadyCheckoutModal } from './components/ReadyCheckoutModal';
import { SocialLinksRow } from './components/StencilSvg';
import type { CategoryFilter, DxfItem, SocialLinks, TierFilter, ViewMode } from './types/dxf';
import { buildR12DxfContent, formatSlugFilename } from './utils/catalogLogic';
import {
  idbGet,
  loadExpressFee,
  loadItems,
  loadSocialLinks,
  saveExpressFeeToStorage,
  saveItems,
  saveSocialLinksToStorage,
  triggerDownload,
} from './utils/storage';

export default function App() {
  const [items, setItems] = useState<DxfItem[]>(() => loadItems());
  const [socialLinks, setSocialLinks] = useState<SocialLinks>(() => loadSocialLinks());
  const [expressFee, setExpressFee] = useState<number>(() => loadExpressFee());

  const [activeView, setActiveView] = useState<ViewMode>('catalog');
  const [activeTier, setActiveTier] = useState<TierFilter>('all');
  const [activeCat, setActiveCat] = useState<CategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const [modalItem, setModalItem] = useState<DxfItem | null>(null);
  const [ownerLoginOpen, setOwnerLoginOpen] = useState(false);
  const [ownerDashOpen, setOwnerDashOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  const toastTimerRef = useRef<number | null>(null);
  const tripleCountRef = useRef(0);
  const tripleTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastVisible(false);
    }, 2300);
  }, []);

  useEffect(() => {
    saveItems(items);
    const el = document.getElementById('schemaJsonLd');
    if (el && el.textContent) {
      try {
        const data = JSON.parse(el.textContent);
        data.hasOfferCatalog.itemListElement = items.map((it, idx) => ({
          '@type': 'Offer',
          position: idx + 1,
          name: it.title,
          priceCurrency: 'PKR',
          price: Number(it.price || 0),
        }));
        el.textContent = JSON.stringify(data);
      } catch {
        // Ignore malformed JSON-LD
      }
    }
  }, [items]);

  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === '#admin') {
        setOwnerLoginOpen(true);
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => {
      window.removeEventListener('hashchange', checkHash);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (tripleTimerRef.current) window.clearTimeout(tripleTimerRef.current);
    };
  }, []);

  const handleOpenTierMenu = (tier: TierFilter) => {
    setActiveView('catalog');
    setActiveTier(tier);
    window.requestAnimationFrame(() => {
      document.getElementById('viewCatalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleDownloadFree = async (item: DxfItem) => {
    try {
      const blob = await idbGet(`vec_${item.id}`);
      if (blob) {
        triggerDownload(blob, item.vectorName || `${item.id}.dxf`);
        showToast('Downloaded DXF file');
        return;
      }
    } catch {
      // Fallback to R12 DXF generation
    }
    const r12 = buildR12DxfContent();
    triggerDownload(new Blob([r12], { type: 'application/dxf' }), formatSlugFilename(item.title, 'dxf'));
    showToast('Downloaded R12 ASCII DXF');
  };

  const handleCopyrightTripleClick = () => {
    tripleCountRef.current += 1;
    if (tripleTimerRef.current) {
      window.clearTimeout(tripleTimerRef.current);
    }
    tripleTimerRef.current = window.setTimeout(() => {
      tripleCountRef.current = 0;
    }, 700);
    if (tripleCountRef.current >= 3) {
      tripleCountRef.current = 0;
      setOwnerLoginOpen(true);
    }
  };

  const handleExitOwnerMode = () => {
    setOwnerDashOpen(false);
    if (window.location.hash === '#admin') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  return (
    <>
      <div className="laser-bg" aria-hidden="true">
        <div className="laser-beam b1" />
        <div className="laser-beam b2" />
        <div className="laser-beam b3" />
      </div>
      <div className="cinema-vignette" aria-hidden="true" />
      <div className="cinema-grain" aria-hidden="true" />

      <Header socialLinks={socialLinks} onSwitchView={setActiveView} onOpenTierMenu={handleOpenTierMenu} />

      <main>
        <Hero
          activeView={activeView}
          onSwitchView={setActiveView}
          onOpenTierMenu={handleOpenTierMenu}
          onShowToast={showToast}
        />

        {activeView === 'catalog' ? (
          <CatalogSection
            items={items}
            activeTier={activeTier}
            activeCat={activeCat}
            searchQuery={searchQuery}
            onSetTier={setActiveTier}
            onSetCat={setActiveCat}
            onSearchChange={setSearchQuery}
            onDownloadFree={(item) => void handleDownloadFree(item)}
            onOrderPaid={setModalItem}
          />
        ) : (
          <CustomStudio expressFee={expressFee} onShowToast={showToast} />
        )}
      </main>

      <footer className="site-footer">
        <div className="site-container footer-grid">
          <div>
            <button
              type="button"
              className="copyright-trigger"
              id="copyrightText"
              onClick={handleCopyrightTripleClick}
            >
              © DXF Custom Files. All rights reserved.
            </button>
            <div className="meta">
              Ahsan Murtaza CNC DXF Files • Gujar Khan, Rawalpindi &amp; Worldwide • WhatsApp: 03055330894
            </div>
          </div>

          <SocialLinksRow links={socialLinks} ariaLabel="Follow Us" />

          <div className="urdu" style={{ color: 'var(--amber-bright)' }}>
            ڈی ایکس ایف کسٹم فائلز
          </div>
        </div>
      </footer>

      <ReadyCheckoutModal
        item={modalItem}
        expressFee={expressFee}
        onClose={() => setModalItem(null)}
        onShowToast={showToast}
      />

      <OwnerLoginModal
        isOpen={ownerLoginOpen}
        onClose={() => setOwnerLoginOpen(false)}
        onUnlock={() => {
          setOwnerLoginOpen(false);
          setOwnerDashOpen(true);
        }}
        onShowToast={showToast}
      />

      <OwnerDashboard
        isOpen={ownerDashOpen}
        items={items}
        expressFee={expressFee}
        socialLinks={socialLinks}
        onExit={handleExitOwnerMode}
        onSaveSocialLinks={(links) => {
          setSocialLinks(links);
          saveSocialLinksToStorage(links);
          showToast('Social media links saved');
        }}
        onSaveExpressFee={(fee) => {
          setExpressFee(fee);
          saveExpressFeeToStorage(fee);
          showToast('Express fee updated');
        }}
        onAddItem={(item) => setItems((prev) => [item, ...prev])}
        onUpdateItemPrice={(id, newPrice) => {
          setItems((prev) =>
            prev.map((it) =>
              it.id === id
                ? { ...it, price: newPrice, isFree: newPrice === 0 || it.category === 'Free DXF Files' }
                : it
            )
          );
          showToast('Price updated');
        }}
        onAttachVectorName={(id, vectorName) => {
          setItems((prev) => prev.map((it) => (it.id === id ? { ...it, vectorName } : it)));
        }}
        onDeleteItem={(id) => {
          setItems((prev) => prev.filter((it) => it.id !== id));
          showToast('Deleted');
        }}
        onShowToast={showToast}
      />

      <div className={`toast ${toastVisible ? 'show' : ''}`} id="toast" role="status" aria-live="polite">
        {toastMsg}
      </div>
    </>
  );
}
