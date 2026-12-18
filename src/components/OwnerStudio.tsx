import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import type { DxfItem, SocialLinks } from '../types/dxf';
import { DEFAULT_SOCIAL } from '../utils/catalogLogic';
import { idbPut, triggerDownload } from '../utils/storage';
import { pulseElement } from './StencilSvg';

interface OwnerLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUnlock: () => void;
  onShowToast: (msg: string) => void;
}

export function OwnerLoginModal({ isOpen, onClose, onUnlock, onShowToast }: OwnerLoginModalProps) {
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (isOpen) {
      setPassword('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleUnlock = () => {
    if (password === 'ahsan786') {
      onUnlock();
    } else {
      onShowToast('Invalid password');
    }
  };

  return (
    <div className="modal-backdrop" id="ownerLoginModal" role="dialog" aria-modal="true" aria-labelledby="ownerLoginTitle">
      <div className="modal-card glass">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <h3 id="ownerLoginTitle" style={{ color: 'var(--amber-bright)', fontWeight: 700 }}>
            Owner Studio Unlock
          </h3>
          <button
            type="button"
            className="laser-btn btn-secondary"
            onClick={(e) => {
              pulseElement(e.currentTarget);
              onClose();
            }}
            style={{ padding: '6px 12px', borderRadius: '8px' }}
          >
            Close
          </button>
        </div>
        <label htmlFor="ownerPass" className="sr-only">
          Owner password
        </label>
        <input
          type="password"
          id="ownerPass"
          className="studio-input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Owner password"
          style={{ marginBottom: '12px' }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              handleUnlock();
            }
          }}
        />
        <button
          type="button"
          className="laser-btn btn-primary"
          onClick={(e) => {
            pulseElement(e.currentTarget);
            handleUnlock();
          }}
          style={{ width: '100%', padding: '12px', borderRadius: '11px' }}
        >
          Unlock
        </button>
      </div>
    </div>
  );
}

interface OwnerDashboardProps {
  isOpen: boolean;
  items: DxfItem[];
  expressFee: number;
  socialLinks: SocialLinks;
  onExit: () => void;
  onSaveSocialLinks: (links: SocialLinks) => void;
  onSaveExpressFee: (fee: number) => void;
  onAddItem: (item: DxfItem) => void;
  onUpdateItemPrice: (id: string, price: number) => void;
  onAttachVectorName: (id: string, vectorName: string) => void;
  onDeleteItem: (id: string) => void;
  onShowToast: (msg: string) => void;
}

export function OwnerDashboard({
  isOpen,
  items,
  expressFee,
  socialLinks,
  onExit,
  onSaveSocialLinks,
  onSaveExpressFee,
  onAddItem,
  onUpdateItemPrice,
  onAttachVectorName,
  onDeleteItem,
  onShowToast,
}: OwnerDashboardProps) {
  const [whatsapp, setWhatsapp] = useState(socialLinks.whatsapp || DEFAULT_SOCIAL.whatsapp);
  const [tiktok, setTiktok] = useState(socialLinks.tiktok || '');
  const [instagram, setInstagram] = useState(socialLinks.instagram || '');
  const [facebook, setFacebook] = useState(socialLinks.facebook || '');
  const [feeInput, setFeeInput] = useState(String(expressFee));

  const [title, setTitle] = useState('');
  const [urdu, setUrdu] = useState('');
  const [category, setCategory] = useState('Wall Frames');
  const [price, setPrice] = useState('0');
  const [formats, setFormats] = useState('.DXF / .CDR / .SVG');
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [vectorFile, setVectorFile] = useState<File | null>(null);

  useEffect(() => {
    if (isOpen) {
      setWhatsapp(socialLinks.whatsapp || DEFAULT_SOCIAL.whatsapp);
      setTiktok(socialLinks.tiktok || '');
      setInstagram(socialLinks.instagram || '');
      setFacebook(socialLinks.facebook || '');
      setFeeInput(String(expressFee));
    }
  }, [isOpen, socialLinks, expressFee]);

  if (!isOpen) return null;

  const handleSaveSocial = (e: FormEvent) => {
    e.preventDefault();
    onSaveSocialLinks({
      whatsapp: whatsapp.trim() || DEFAULT_SOCIAL.whatsapp,
      tiktok: tiktok.trim() || DEFAULT_SOCIAL.tiktok,
      instagram: instagram.trim() || DEFAULT_SOCIAL.instagram,
      facebook: facebook.trim() || DEFAULT_SOCIAL.facebook,
    });
  };

  const handlePublish = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const id = 'dxf_' + Date.now();
    const numericPrice = Math.max(0, Number(price) || 0);
    let photo = '';
    if (photoFile) {
      photo = await new Promise<string>((resolve) => {
        const r = new FileReader();
        r.onload = () => resolve(typeof r.result === 'string' ? r.result : '');
        r.readAsDataURL(photoFile);
      });
    }
    if (vectorFile) {
      await idbPut(`vec_${id}`, vectorFile);
    }

    onAddItem({
      id,
      title: title.trim(),
      urdu: urdu.trim(),
      category,
      formats: formats.trim() || '.DXF / .CDR / .SVG',
      price: numericPrice,
      isFree: numericPrice === 0 || category === 'Free DXF Files',
      ownerUploaded: true,
      photo,
      vectorName: vectorFile?.name || '',
    });

    setTitle('');
    setUrdu('');
    setPrice('0');
    setPhotoFile(null);
    setVectorFile(null);
    onShowToast('Published to storefront');
  };

  const handleAttachVector = async (id: string, e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    await idbPut(`vec_${id}`, f);
    onAttachVectorName(id, f.name);
    onShowToast(`Attached ${f.name}`);
  };

  const downloadZipBundle = (kind: 'netlify' | 'source') => {
    const content =
      kind === 'netlify' ? JSON.stringify({ build: 'dist/index.html', items }, null, 2) : document.documentElement.outerHTML;
    triggerDownload(new Blob([content], { type: 'application/octet-stream' }), `dxf-custom-files-${kind}-bundle.zip`);
    onShowToast(`Downloaded ${kind} bundle`);
  };

  return (
    <div id="ownerDashboard" className="owner-dashboard" role="dialog" aria-modal="true" aria-label="Owner Studio">
      <div className="site-container" style={{ maxWidth: '980px' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '22px',
          }}
        >
          <div>
            <h2 className="font-display" style={{ color: 'var(--amber-bright)', fontSize: '1.5rem' }}>
              DXF Custom Files — Owner Studio
            </h2>
            <p className="meta">Saved in localStorage + IndexedDB. Zero public visibility.</p>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="laser-btn btn-secondary"
              onClick={() => downloadZipBundle('netlify')}
              style={{ padding: '9px 14px', borderRadius: '10px', fontSize: '0.84rem' }}
            >
              Download Netlify Build ZIP
            </button>
            <button
              type="button"
              className="laser-btn btn-secondary"
              onClick={() => downloadZipBundle('source')}
              style={{ padding: '9px 14px', borderRadius: '10px', fontSize: '0.84rem' }}
            >
              Download Source Code ZIP
            </button>
            <button
              type="button"
              className="laser-btn btn-primary"
              onClick={onExit}
              style={{ padding: '9px 16px', borderRadius: '10px', fontSize: '0.84rem' }}
            >
              Exit Owner Mode
            </button>
          </div>
        </div>

        <form className="panel glass" style={{ marginBottom: '20px' }} onSubmit={handleSaveSocial}>
          <h3 style={{ color: 'var(--amber-bright)', marginBottom: '12px', fontWeight: 700 }}>
            Social Media Links (WhatsApp, TikTok, Instagram, Facebook)
          </h3>
          <div className="form-row">
            <div className="form-group">
              <label className="field-label" htmlFor="socWhatsapp">
                <span>WhatsApp URL</span>
              </label>
              <input
                type="url"
                id="socWhatsapp"
                className="studio-input"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="https://wa.me/923055330894"
              />
            </div>
            <div className="form-group">
              <label className="field-label" htmlFor="socTiktok">
                <span>TikTok Profile / Page URL</span>
              </label>
              <input
                type="url"
                id="socTiktok"
                className="studio-input"
                value={tiktok}
                onChange={(e) => setTiktok(e.target.value)}
                placeholder="https://www.tiktok.com/@yourpage"
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="field-label" htmlFor="socInstagram">
                <span>Instagram Profile / Page URL</span>
              </label>
              <input
                type="url"
                id="socInstagram"
                className="studio-input"
                value={instagram}
                onChange={(e) => setInstagram(e.target.value)}
                placeholder="https://www.instagram.com/yourpage"
              />
            </div>
            <div className="form-group">
              <label className="field-label" htmlFor="socFacebook">
                <span>Facebook Page URL</span>
              </label>
              <input
                type="url"
                id="socFacebook"
                className="studio-input"
                value={facebook}
                onChange={(e) => setFacebook(e.target.value)}
                placeholder="https://www.facebook.com/yourpage"
              />
            </div>
          </div>
          <button type="submit" className="laser-btn btn-primary" style={{ width: '100%', padding: '12px', borderRadius: '11px' }}>
            Save Social Links
          </button>
        </form>

        <div className="panel glass" style={{ marginBottom: '20px' }}>
          <label className="field-label" htmlFor="ownerExpressFee">
            <span>4-Hour Express Extra Fee (PKR)</span>
          </label>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <input
              type="number"
              id="ownerExpressFee"
              className="studio-input"
              min="0"
              value={feeInput}
              onChange={(e) => setFeeInput(e.target.value)}
              style={{ maxWidth: '220px' }}
            />
            <button
              type="button"
              className="laser-btn btn-primary"
              onClick={() => onSaveExpressFee(Math.max(0, Number(feeInput) || 0))}
              style={{ padding: '10px 18px', borderRadius: '11px' }}
            >
              Save Express Fee
            </button>
          </div>
        </div>

        <form className="panel glass" style={{ marginBottom: '22px' }} onSubmit={handlePublish}>
          <h3 style={{ color: 'var(--ivory)', marginBottom: '14px', fontWeight: 700 }}>
            Publish New Paid or Free DXF Design
          </h3>
          <div className="form-row">
            <div className="form-group">
              <label className="field-label" htmlFor="odTitle">
                <span>Title</span>
              </label>
              <input
                type="text"
                id="odTitle"
                className="studio-input"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Metal Wall Decoration Panel"
              />
            </div>
            <div className="form-group">
              <label className="field-label" htmlFor="odUrdu">
                <span>Urdu Subtitle</span>
              </label>
              <input
                type="text"
                id="odUrdu"
                className="studio-input"
                value={urdu}
                onChange={(e) => setUrdu(e.target.value)}
                placeholder="میٹل وال ڈیکوریشن"
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="field-label" htmlFor="odCat">
                <span>Category</span>
              </label>
              <select id="odCat" className="studio-input" value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="Wall Frames">Wall Frames</option>
                <option value="Free DXF Files">Free DXF Files</option>
                <option value="Islamic Calligraphy">Islamic Calligraphy</option>
                <option value="Jali Gates & Darwaza">Jali Gates &amp; Darwaza</option>
                <option value="Animals & Nature">Animals &amp; Nature</option>
                <option value="DXF Bundles">DXF Bundles</option>
              </select>
            </div>
            <div className="form-group">
              <label className="field-label" htmlFor="odPrice">
                <span>Price (PKR — 0 for Free DXF)</span>
              </label>
              <input
                type="number"
                id="odPrice"
                className="studio-input"
                min="0"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="field-label" htmlFor="odFormats">
                <span>Formats</span>
              </label>
              <input
                type="text"
                id="odFormats"
                className="studio-input"
                value={formats}
                onChange={(e) => setFormats(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="field-label" htmlFor="odPhoto">
                <span>Preview Photo</span>
              </label>
              <input
                type="file"
                id="odPhoto"
                className="studio-input"
                accept="image/*"
                onChange={(e) => setPhotoFile(e.target.files?.[0] || null)}
              />
            </div>
          </div>
          <div className="form-group">
            <label className="field-label" htmlFor="odVectorFile">
              <span>Real Vector File (.dxf/.cdr/.svg/.zip)</span>
            </label>
            <input
              type="file"
              id="odVectorFile"
              className="studio-input"
              accept=".dxf,.cdr,.svg,.zip"
              onChange={(e) => setVectorFile(e.target.files?.[0] || null)}
            />
          </div>
          <button type="submit" className="laser-btn btn-primary" style={{ padding: '12px 22px', borderRadius: '11px' }}>
            Publish Design
          </button>
        </form>

        <div id="ownerList">
          {items.map((it) => (
            <div key={it.id} className="owner-item">
              <div>
                <strong>{it.title}</strong> <span className="meta">({it.category})</span>
              </div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
                <input
                  type="number"
                  min="0"
                  aria-label={`Price for ${it.title}`}
                  className="studio-input"
                  value={it.price}
                  style={{ width: '105px', padding: '7px' }}
                  onChange={(e) => onUpdateItemPrice(it.id, Math.max(0, Number(e.target.value) || 0))}
                />
                <label className="laser-btn btn-secondary" style={{ padding: '7px 11px', borderRadius: '8px', fontSize: '0.8rem' }}>
                  <span>Attach DXF</span>
                  <input
                    type="file"
                    accept=".dxf,.cdr,.svg,.zip"
                    style={{ display: 'none' }}
                    onChange={(e) => void handleAttachVector(it.id, e)}
                  />
                </label>
                <button
                  type="button"
                  className="laser-btn btn-secondary"
                  aria-label={`Delete ${it.title}`}
                  onClick={() => onDeleteItem(it.id)}
                  style={{ padding: '7px 11px', borderRadius: '8px', color: '#fda4af' }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
