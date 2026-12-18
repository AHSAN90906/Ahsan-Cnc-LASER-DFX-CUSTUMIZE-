import type {
  CategoryFilter,
  CustomOrderDraft,
  DxfItem,
  ReadyOrderDraft,
  SocialLinks,
  TierFilter,
} from '../types/dxf';

export const WHATSAPP_URL = 'https://wa.me/923055330894';
export const HERO_LASER_IMG_URL =
  'https://img.magnific.com/premium-photo/cutting-edge-cnc-plasma-laser-cutter-machine-generative-ai_960080-384.jpg?semt=ais_hybrid&w=740&q=80';
export const BRAND_LOGO_URL =
  'https://ahsandigitalstudio.rf.gd/wp-content/uploads/2026/10/c397854f65df0048c39598eed588e799ad43a0b4dc48b77076dca762d71595e9.jpg';

export const DEFAULT_SOCIAL: SocialLinks = {
  whatsapp: WHATSAPP_URL,
  tiktok: 'https://www.tiktok.com/',
  instagram: 'https://www.instagram.com/',
  facebook: 'https://www.facebook.com/',
};

export const DEFAULT_ITEMS: DxfItem[] = [
  {
    id: 'f1',
    title: 'Geometric Wall Decoration Stencil',
    urdu: 'وال ڈیکوریشن اسٹینسل',
    category: 'Free DXF Files',
    formats: '.DXF / .SVG',
    price: 0,
    isFree: true,
    ownerUploaded: true,
    keywords: ['wall decoration', 'metal wall decoration', 'wall art'],
    svg: 'frame',
  },
  {
    id: 'f2',
    title: 'Bismillah Mini Plaque Free DXF',
    urdu: 'بسم اللہ مفت فائل',
    category: 'Free DXF Files',
    formats: '.DXF / .SVG',
    price: 0,
    isFree: true,
    ownerUploaded: false,
    keywords: ['islamic', 'calligraphy', 'free dxf'],
    svg: 'calligraphy',
  },
  {
    id: 'p1',
    title: 'Metal Wall Decoration Mandala',
    urdu: 'میٹل وال ڈیکوریشن',
    category: 'Wall Frames',
    formats: '.DXF / .CDR / .SVG',
    price: 1400,
    isFree: false,
    ownerUploaded: true,
    keywords: ['wall decoration', 'metal wall decoration', 'wall frame'],
    svg: 'frame',
  },
  {
    id: 'p2',
    title: 'Ayatul Kursi Laser Calligraphy',
    urdu: 'آیت الکرسی خطاطی',
    category: 'Islamic Calligraphy',
    formats: '.DXF / .CDR / .SVG',
    price: 1650,
    isFree: false,
    svg: 'calligraphy',
  },
  {
    id: 'p3',
    title: 'Mughal Jali Main Darwaza',
    urdu: 'مغل جالی دروازہ',
    category: 'Jali Gates & Darwaza',
    formats: '.DXF / .CDR',
    price: 3200,
    isFree: false,
    svg: 'jali',
  },
  {
    id: 'p4',
    title: 'Galloping Horses CNC Panel',
    urdu: 'گھوڑوں کا پینل',
    category: 'Animals & Nature',
    formats: '.DXF / .CDR / .SVG',
    price: 950,
    isFree: false,
    svg: 'animal',
  },
  {
    id: 'p5',
    title: 'Mega CNC DXF Bundle',
    urdu: 'ڈی ایکس ایف بنڈل',
    category: 'DXF Bundles',
    formats: '.DXF / .CDR / .SVG',
    price: 4500,
    isFree: false,
    svg: 'bundle',
  },
];

export function isFreeItem(item: DxfItem): boolean {
  return Boolean(item.isFree) || Number(item.price) === 0 || item.category === 'Free DXF Files';
}

export function scoreItem(item: DxfItem, query: string): number {
  if (!query.trim()) {
    return item.ownerUploaded ? 2 : 1;
  }
  const q = query.toLowerCase().trim();
  const expanded = [q];
  if (q.includes('wall decoration') || q.includes('metal wall decoration')) {
    expanded.push('wall', 'frame', 'decoration', 'panel', 'mandala');
  }
  const hay = `${item.title} ${item.urdu || ''} ${item.category} ${(item.keywords || []).join(' ')}`.toLowerCase();
  let score = 0;
  for (const term of expanded) {
    if (hay.includes(term)) {
      score += term === q ? 12 : 4;
    }
  }
  if (item.ownerUploaded && score > 0) {
    score += 5;
  }
  return score;
}

export function filterAndSortItems(
  items: DxfItem[],
  tier: TierFilter,
  category: CategoryFilter,
  query: string
): DxfItem[] {
  const trimmed = query.trim();
  return items
    .filter((item) => {
      const free = isFreeItem(item);
      if (tier === 'free' && !free) return false;
      if (tier === 'paid' && free) return false;
      if (category === 'All') return true;
      if (category === 'Free DXF Files') return free;
      return item.category === category;
    })
    .map((item) => ({ item, score: scoreItem(item, trimmed) }))
    .filter((entry) => !trimmed || entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.item);
}

export function getTierCounts(items: DxfItem[]): { all: number; free: number; paid: number } {
  const free = items.filter(isFreeItem).length;
  return {
    all: items.length,
    free,
    paid: items.length - free,
  };
}

export function formatSlugFilename(title: string, ext = 'dxf'): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `${slug || 'dxf-design'}.${ext}`;
}

export function buildR12DxfContent(): string {
  return [
    '0', 'SECTION', '2', 'ENTITIES',
    '0', 'LINE', '8', '0', '10', '0.0', '20', '0.0', '11', '100.0', '21', '0.0',
    '0', 'LINE', '8', '0', '10', '100.0', '20', '0.0', '11', '100.0', '21', '100.0',
    '0', 'LINE', '8', '0', '10', '100.0', '20', '100.0', '11', '0.0', '21', '100.0',
    '0', 'LINE', '8', '0', '10', '0.0', '20', '100.0', '11', '0.0', '21', '0.0',
    '0', 'ENDSEC', '0', 'EOF',
  ].join('\n');
}

export function buildReadyWhatsAppMessage(draft: ReadyOrderDraft): string {
  const qtyLine = draft.material === 'DXF File Only' ? '' : `\nQuantity: ${draft.qty || '1'}`;
  return [
    'New Order - DXF Custom Files (Paid Ready Design)',
    `Design: ${draft.item.title} (${draft.item.category})`,
    `Price: PKR ${Number(draft.item.price).toLocaleString()}`,
    `Dimensions: ${draft.width} × ${draft.height} ${draft.unit}`,
    `Material: ${draft.material}${qtyLine}`,
    `Delivery: ${draft.speed} (Express Fee: ${draft.expressFee} PKR)`,
    `Name: ${draft.name.trim() || 'Customer'} | WhatsApp: ${draft.phone.trim() || '-'}`,
    `City/Notes: ${draft.notes.trim() || '-'}`,
  ].join('\n');
}

export function buildCustomWhatsAppMessage(draft: CustomOrderDraft): string {
  const qtyLine = draft.material === 'DXF File Only' ? '' : `\nQuantity: ${draft.qty || '1'}`;
  return [
    'Custom DXF Order - DXF Custom Files',
    `Text / Design Request: ${draft.text.trim() || '-'}`,
    `Type: ${draft.type}`,
    `Dimensions: ${draft.width} × ${draft.height} ${draft.unit}`,
    `Material / Format: ${draft.material}${qtyLine}`,
    `Delivery: ${draft.speed} (Owner Express Fee: ${draft.expressFee} PKR)`,
    `Reference Photo: ${draft.photoName || 'Attach in WhatsApp'}`,
    `Name: ${draft.name.trim() || '-'} | Phone: ${draft.phone.trim() || '-'}`,
    `Notes: ${draft.notes.trim() || '-'}`,
  ].join('\n');
}
