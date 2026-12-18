import { useEffect, useState } from 'react';
import type { DeliverySpeed, DxfItem } from '../types/dxf';
import { buildReadyWhatsAppMessage } from '../utils/catalogLogic';
import { openWhatsAppWithText } from '../utils/storage';
import { pulseElement } from './StencilSvg';

interface ReadyCheckoutModalProps {
  item: DxfItem | null;
  expressFee: number;
  onClose: () => void;
  onShowToast: (msg: string) => void;
}

export function ReadyCheckoutModal({ item, expressFee, onClose, onShowToast }: ReadyCheckoutModalProps) {
  const [width, setWidth] = useState('4');
  const [height, setHeight] = useState('6');
  const [unit, setUnit] = useState<'Feet' | 'Inches'>('Feet');
  const [material, setMaterial] = useState('DXF File Only');
  const [qty, setQty] = useState('1');
  const [speed, setSpeed] = useState<DeliverySpeed>('10h Standard');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (item) {
      setMaterial('DXF File Only');
    }
  }, [item]);

  if (!item) return null;

  const handleConfirm = () => {
    const msg = buildReadyWhatsAppMessage({
      item,
      width,
      height,
      unit,
      material,
      qty,
      speed,
      expressFee,
      name,
      phone,
      notes,
    });
    openWhatsAppWithText(msg);
    onShowToast('Opening WhatsApp checkout');
  };

  const handleCopyPreview = async () => {
    if (!item.photo) {
      onShowToast('Vector preview uses inline SVG');
      return;
    }
    try {
      const res = await fetch(item.photo);
      const blob = await res.blob();
      await navigator.clipboard.write([new ClipboardItem({ [blob.type]: blob })]);
      onShowToast('Design image copied');
    } catch {
      onShowToast('Copy not supported in this browser');
    }
  };

  return (
    <div className="modal-backdrop" id="readyModal" role="dialog" aria-modal="true" aria-labelledby="readyModalTitle">
      <div className="modal-card glass">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', gap: '12px' }}>
          <h3 id="readyModalTitle" style={{ color: 'var(--amber-bright)', fontWeight: 700 }}>
            {item.title} — PKR {Number(item.price).toLocaleString()}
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

        <div className="form-row">
          <div className="form-group">
            <label className="field-label" htmlFor="rdWidth">
              <span>Dimensions</span>
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 0.9fr', gap: '6px' }}>
              <input
                type="number"
                id="rdWidth"
                aria-label="Width"
                className="studio-input"
                value={width}
                min="0.5"
                step="0.5"
                onChange={(e) => setWidth(e.target.value)}
              />
              <input
                type="number"
                id="rdHeight"
                aria-label="Height"
                className="studio-input"
                value={height}
                min="0.5"
                step="0.5"
                onChange={(e) => setHeight(e.target.value)}
              />
              <select
                id="rdUnit"
                aria-label="Unit"
                className="studio-input"
                value={unit}
                onChange={(e) => setUnit(e.target.value as 'Feet' | 'Inches')}
              >
                <option value="Feet">Feet</option>
                <option value="Inches">Inches</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="field-label" htmlFor="rdMaterial">
              <span>Material</span>
            </label>
            <select
              id="rdMaterial"
              className="studio-input"
              value={material}
              onChange={(e) => setMaterial(e.target.value)}
            >
              <option value="DXF File Only">DXF File Only</option>
              <option value="MS Mild Steel">MS Mild Steel</option>
              <option value="GI/Silver">GI/Silver</option>
              <option value="Stainless Steel">Stainless Steel</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="field-label" htmlFor="rdSpeed">
              <span>Delivery Speed</span>
            </label>
            <select
              id="rdSpeed"
              className="studio-input"
              value={speed}
              onChange={(e) => setSpeed(e.target.value as DeliverySpeed)}
            >
              <option value="10h Standard">10h Standard</option>
              <option value="4h Express">4h Express</option>
            </select>
          </div>

          {material !== 'DXF File Only' && (
            <div className="form-group" id="rdQtyGroup">
              <label className="field-label" htmlFor="rdQty">
                <span>Quantity</span>
              </label>
              <input
                type="number"
                id="rdQty"
                className="studio-input"
                value={qty}
                min="1"
                onChange={(e) => setQty(e.target.value)}
              />
            </div>
          )}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="field-label" htmlFor="rdName">
              <span>Name</span>
            </label>
            <input
              type="text"
              id="rdName"
              className="studio-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
            />
          </div>
          <div className="form-group">
            <label className="field-label" htmlFor="rdPhone">
              <span>WhatsApp / Phone</span>
            </label>
            <input
              type="tel"
              id="rdPhone"
              className="studio-input"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="03XX-XXXXXXX"
            />
          </div>
        </div>

        <div className="form-group">
          <label className="field-label" htmlFor="rdNotes">
            <span>City / Delivery Address or Notes</span>
          </label>
          <textarea
            id="rdNotes"
            className="studio-input"
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Gujar Khan, Rawalpindi, or notes"
          />
        </div>

        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="laser-btn btn-primary"
            onClick={(e) => {
              pulseElement(e.currentTarget);
              handleConfirm();
            }}
            style={{ flex: 1, padding: '13px', borderRadius: '11px' }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
            </svg>
            <span>Confirm &amp; Send on WhatsApp</span>
          </button>

          <button
            type="button"
            className="laser-btn btn-secondary"
            onClick={(e) => {
              pulseElement(e.currentTarget);
              void handleCopyPreview();
            }}
            style={{ padding: '13px 16px', borderRadius: '11px' }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <rect x="9" y="9" width="13" height="13" rx="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
            <span>Copy Design Image</span>
          </button>
        </div>
      </div>
    </div>
  );
}
