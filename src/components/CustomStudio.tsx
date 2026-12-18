import { useState, type ChangeEvent, type FormEvent } from 'react';
import type { DeliverySpeed } from '../types/dxf';
import { buildCustomWhatsAppMessage } from '../utils/catalogLogic';
import { openWhatsAppWithText } from '../utils/storage';
import { pulseElement } from './StencilSvg';

interface CustomStudioProps {
  expressFee: number;
  onShowToast: (msg: string) => void;
}

export function CustomStudio({ expressFee, onShowToast }: CustomStudioProps) {
  const [text, setText] = useState('');
  const [type, setType] = useState('Custom DXF File');
  const [material, setMaterial] = useState('DXF File Only');
  const [width, setWidth] = useState('4');
  const [height, setHeight] = useState('6');
  const [unit, setUnit] = useState<'Feet' | 'Inches'>('Feet');
  const [qty, setQty] = useState('1');
  const [speed, setSpeed] = useState<DeliverySpeed>('10h Standard');
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');

  const liveMessage = buildCustomWhatsAppMessage({
    text,
    type,
    width,
    height,
    unit,
    material,
    qty,
    speed,
    expressFee,
    photoName: photoFile?.name,
    name,
    phone,
    notes,
  });

  const applyPreset = (presetText: string, presetType: string) => {
    setText(presetText);
    setType(presetType);
    onShowToast('Preset applied');
  };

  const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoFile(file);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await navigator.clipboard?.writeText(liveMessage);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
    openWhatsAppWithText(liveMessage);
    onShowToast('Opening WhatsApp with your custom DXF brief');
  };

  const handleSharePhotoAndText = async () => {
    try {
      if (navigator.share && photoFile && navigator.canShare?.({ files: [photoFile] })) {
        await navigator.share({
          title: 'DXF Custom Files Order',
          text: liveMessage,
          files: [photoFile],
        });
        return;
      }
    } catch {
      // Fallback to copying brief
    }
    try {
      await navigator.clipboard?.writeText(liveMessage);
    } catch {
      // Ignore clipboard rejection
    }
    onShowToast('Order copied; attach photo in WhatsApp');
  };

  const handleCopyPhoto = async () => {
    if (!photoFile) {
      onShowToast('Upload a reference photo first');
      return;
    }
    try {
      await navigator.clipboard.write([new ClipboardItem({ [photoFile.type]: photoFile })]);
      onShowToast('Photo copied to clipboard');
    } catch {
      onShowToast('Clipboard image copy unavailable');
    }
  };

  return (
    <section id="viewCustom" className="view-fade" style={{ padding: '24px 0 40px' }}>
      <div className="site-container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '12px',
            marginBottom: '20px',
          }}
        >
          <div>
            <h2 className="font-editorial" style={{ fontSize: '2.1rem', fontWeight: 600, color: 'var(--ivory)' }}>
              Custom DXF Order Studio — Text &amp; Photo to DXF
            </h2>
            <p className="meta">
              Sab se asan tareeqa: apna text/naam likhein ya photo attach karein, DXF file order direct WhatsApp par
              bhejein.
            </p>
          </div>
          <div className="urdu" style={{ fontSize: '1.2rem', color: 'var(--amber-bright)' }}>
            لکھا ہوا کسٹم ڈی ایکس ایف آرڈر
          </div>
        </div>

        <div className="studio-grid">
          <form className="panel glass" onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="field-label" htmlFor="coText">
                <span>1. What should be written / designed in the DXF?</span>
                <span className="urdu">ڈیزائن میں کیا لکھنا ہے؟</span>
              </label>
              <input
                type="text"
                id="coText"
                className="studio-input"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="e.g. Bismillah, Ayatul Kursi, Family Nameplate, or Quote"
              />
              <div className="quick-presets" style={{ marginTop: '10px' }}>
                <button
                  type="button"
                  className="quick-chip"
                  onClick={(e) => {
                    pulseElement(e.currentTarget);
                    applyPreset('Bismillah Calligraphy DXF', 'Islamic Calligraphy');
                  }}
                >
                  Bismillah
                </button>
                <button
                  type="button"
                  className="quick-chip"
                  onClick={(e) => {
                    pulseElement(e.currentTarget);
                    applyPreset('Ayatul Kursi Wall Frame DXF', 'Islamic Calligraphy');
                  }}
                >
                  Ayatul Kursi
                </button>
                <button
                  type="button"
                  className="quick-chip"
                  onClick={(e) => {
                    pulseElement(e.currentTarget);
                    applyPreset('Modern House Nameplate DXF', 'Custom Stencil');
                  }}
                >
                  Nameplate
                </button>
                <button
                  type="button"
                  className="quick-chip"
                  onClick={(e) => {
                    pulseElement(e.currentTarget);
                    applyPreset('Floral Metal Wall Art DXF', 'Wall Frame / Metal Wall Decoration');
                  }}
                >
                  Wall Art
                </button>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="field-label" htmlFor="coType">
                  <span>2. Product Type</span>
                  <span className="urdu">قسم</span>
                </label>
                <select id="coType" className="studio-input" value={type} onChange={(e) => setType(e.target.value)}>
                  <option value="Custom DXF File">Custom DXF File</option>
                  <option value="Islamic Calligraphy">Islamic Calligraphy</option>
                  <option value="Wall Frame / Metal Wall Decoration">Wall Frame / Metal Wall Decoration</option>
                  <option value="Jali Gate / Darwaza">Jali Gate / Darwaza</option>
                  <option value="Custom Stencil">Custom Stencil</option>
                </select>
              </div>

              <div className="form-group">
                <label className="field-label" htmlFor="coMaterial">
                  <span>Delivery Format</span>
                  <span className="urdu">فائل فارمیٹ</span>
                </label>
                <select
                  id="coMaterial"
                  className="studio-input"
                  value={material}
                  onChange={(e) => setMaterial(e.target.value)}
                >
                  <option value="DXF File Only">DXF File Only (.DXF / .CDR / .SVG)</option>
                  <option value="MS Mild Steel">MS Mild Steel</option>
                  <option value="GI/Silver">GI/Silver</option>
                  <option value="Stainless Steel">Stainless Steel</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="field-label" htmlFor="coWidth">
                  <span>3. Dimensions (Width × Height)</span>
                  <span className="urdu">پیمائش</span>
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 0.9fr', gap: '8px' }}>
                  <input
                    type="number"
                    id="coWidth"
                    aria-label="Width"
                    className="studio-input"
                    value={width}
                    min="0.5"
                    step="0.5"
                    onChange={(e) => setWidth(e.target.value)}
                  />
                  <input
                    type="number"
                    id="coHeight"
                    aria-label="Height"
                    className="studio-input"
                    value={height}
                    min="0.5"
                    step="0.5"
                    onChange={(e) => setHeight(e.target.value)}
                  />
                  <select
                    id="coUnit"
                    aria-label="Dimension Unit"
                    className="studio-input"
                    value={unit}
                    onChange={(e) => setUnit(e.target.value as 'Feet' | 'Inches')}
                  >
                    <option value="Feet">Feet</option>
                    <option value="Inches">Inches</option>
                  </select>
                </div>
              </div>

              {material !== 'DXF File Only' && (
                <div className="form-group" id="coQtyGroup">
                  <label className="field-label" htmlFor="coQty">
                    <span>Quantity (Sheets/Pieces)</span>
                    <span className="urdu">تعداد</span>
                  </label>
                  <input
                    type="number"
                    id="coQty"
                    className="studio-input"
                    value={qty}
                    min="1"
                    onChange={(e) => setQty(e.target.value)}
                  />
                </div>
              )}
            </div>

            <div className="form-group">
              <div className="field-label" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.88rem', fontWeight: 700 }}>
                <span>4. Delivery Speed</span>
                <span className="urdu" style={{ color: 'var(--amber-bright)', fontSize: '0.84rem' }}>
                  ڈیلیوری
                </span>
              </div>
              <div className="speed-cards">
                <button
                  type="button"
                  className={`speed-option ${speed === '10h Standard' ? 'active' : ''}`}
                  id="coSpeed10"
                  onClick={() => setSpeed('10h Standard')}
                >
                  <strong>10h Standard</strong>
                  <div className="urdu" style={{ color: 'var(--amber-bright)', fontSize: '0.82rem' }}>
                    10 گھنٹے
                  </div>
                </button>
                <button
                  type="button"
                  className={`speed-option ${speed === '4h Express' ? 'active' : ''}`}
                  id="coSpeed4"
                  onClick={() => setSpeed('4h Express')}
                >
                  <strong>4h Express</strong>{' '}
                  <span id="coExpressTag" className="meta">
                    {expressFee ? `(+${expressFee} PKR)` : ''}
                  </span>
                  <div className="urdu" style={{ color: 'var(--amber-bright)', fontSize: '0.82rem' }}>
                    4 گھنٹے فوری
                  </div>
                </button>
              </div>
            </div>

            <div className="form-group">
              <label className="field-label" htmlFor="coPhotoInput">
                <span>5. Reference Photo / Sketch (Optional)</span>
                <span className="urdu">تصویر</span>
              </label>
              <label className="upload-drop" htmlFor="coPhotoInput">
                <div style={{ fontWeight: 700, color: 'var(--amber-bright)' }}>
                  Click to attach reference photo / sketch
                </div>
                <input
                  type="file"
                  id="coPhotoInput"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={handlePhotoChange}
                />
                {photoPreview && <img src={photoPreview} className="upload-preview" alt="Reference preview" />}
              </label>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="field-label" htmlFor="coName">
                  <span>Your Name / نام</span>
                </label>
                <input
                  type="text"
                  id="coName"
                  className="studio-input"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Customer Name"
                />
              </div>
              <div className="form-group">
                <label className="field-label" htmlFor="coPhone">
                  <span>WhatsApp / Phone نمبر</span>
                </label>
                <input
                  type="tel"
                  id="coPhone"
                  className="studio-input"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="03XX-XXXXXXX"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="field-label" htmlFor="coNotes">
                <span>Font / Bridge / Cut Notes</span>
                <span className="urdu">نوٹس</span>
              </label>
              <textarea
                id="coNotes"
                className="studio-input"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Bold connected stencil lines, clean closed DXF nodes..."
              />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <button
                type="submit"
                className="laser-btn btn-primary"
                onClick={(e) => pulseElement(e.currentTarget)}
                style={{ flex: 1, minWidth: '220px', padding: '14px', borderRadius: '11px' }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                </svg>
                <span>Send Custom DXF Order on WhatsApp</span>
              </button>

              <button
                type="button"
                className="laser-btn btn-secondary"
                onClick={(e) => {
                  pulseElement(e.currentTarget);
                  void handleSharePhotoAndText();
                }}
                style={{ padding: '14px 16px', borderRadius: '11px' }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <circle cx="18" cy="5" r="3" />
                  <circle cx="6" cy="12" r="3" />
                  <circle cx="18" cy="19" r="3" />
                  <path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98" />
                </svg>
                <span>Share Photo + Text</span>
              </button>

              <button
                type="button"
                className="laser-btn btn-secondary"
                onClick={(e) => {
                  pulseElement(e.currentTarget);
                  void handleCopyPhoto();
                }}
                style={{ padding: '14px 16px', borderRadius: '11px' }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <rect x="9" y="9" width="13" height="13" rx="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                <span>Copy Photo</span>
              </button>
            </div>
          </form>

          <aside className="panel glass">
            <h3 style={{ color: 'var(--amber-bright)', marginBottom: '8px', fontWeight: 700 }}>
              Live WhatsApp Order Preview
            </h3>
            <p className="meta" style={{ marginBottom: '12px' }}>
              Direct delivery &amp; final quote with Ahsan Murtaza on <strong>03055330894</strong>.
            </p>
            <div className="live-brief" id="liveBriefBox" data-testid="live-brief-box">
              {liveMessage}
            </div>
            <div
              style={{
                padding: '12px 14px',
                borderRadius: '12px',
                background: 'rgba(8,10,15,0.55)',
                border: '1px solid var(--glass-border)',
              }}
            >
              <div className="meta">Express Fee Configured by Owner</div>
              <div
                id="studioExpressFeeDisplay"
                style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--amber-bright)', fontVariantNumeric: 'tabular-nums' }}
              >
                {expressFee} PKR
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
