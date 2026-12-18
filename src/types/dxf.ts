export type StencilKind = 'calligraphy' | 'jali' | 'frame' | 'animal' | 'bundle';

export type DxfCategory =
  | 'Free DXF Files'
  | 'Wall Frames'
  | 'Islamic Calligraphy'
  | 'Jali Gates & Darwaza'
  | 'Animals & Nature'
  | 'DXF Bundles';

export type CategoryFilter = 'All' | DxfCategory;

export type TierFilter = 'all' | 'free' | 'paid';

export type ViewMode = 'catalog' | 'custom';

export type DeliverySpeed = '10h Standard' | '4h Express';

export interface DxfItem {
  id: string;
  title: string;
  urdu?: string;
  category: DxfCategory | string;
  formats: string;
  price: number;
  isFree?: boolean;
  ownerUploaded?: boolean;
  keywords?: string[];
  svg?: StencilKind;
  photo?: string;
  vectorName?: string;
}

export interface SocialLinks {
  whatsapp: string;
  tiktok: string;
  instagram: string;
  facebook: string;
}

export interface CustomOrderDraft {
  text: string;
  type: string;
  width: string;
  height: string;
  unit: 'Feet' | 'Inches';
  material: string;
  qty: string;
  speed: DeliverySpeed;
  expressFee: number;
  photoName?: string;
  name: string;
  phone: string;
  notes: string;
}

export interface ReadyOrderDraft {
  item: DxfItem;
  width: string;
  height: string;
  unit: 'Feet' | 'Inches';
  material: string;
  qty: string;
  speed: DeliverySpeed;
  expressFee: number;
  name: string;
  phone: string;
  notes: string;
}
