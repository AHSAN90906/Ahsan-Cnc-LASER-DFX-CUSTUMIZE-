import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCustomWhatsAppMessage,
  buildR12DxfContent,
  buildReadyWhatsAppMessage,
  DEFAULT_ITEMS,
  filterAndSortItems,
  formatSlugFilename,
  getTierCounts,
  isFreeItem,
  scoreItem,
} from './catalogLogic';

test('getTierCounts returns accurate all, free, and paid counts', () => {
  const counts = getTierCounts(DEFAULT_ITEMS);
  assert.equal(counts.all, 7);
  assert.equal(counts.free, 2);
  assert.equal(counts.paid, 5);
});

test('isFreeItem identifies zero price and Free DXF Files category', () => {
  assert.equal(isFreeItem(DEFAULT_ITEMS[0]), true);
  assert.equal(isFreeItem(DEFAULT_ITEMS[2]), false);
  assert.equal(
    isFreeItem({
      id: 'x',
      title: 'Zero Price Paid Cat',
      category: 'Wall Frames',
      formats: '.DXF',
      price: 0,
    }),
    true
  );
});

test('filterAndSortItems filters by tier, category, and search query', () => {
  const freeItems = filterAndSortItems(DEFAULT_ITEMS, 'free', 'All', '');
  assert.equal(freeItems.length, 2);
  assert.ok(freeItems.every((i) => isFreeItem(i)));

  const wallMatches = filterAndSortItems(DEFAULT_ITEMS, 'all', 'All', 'wall decoration');
  assert.ok(wallMatches.length >= 2);
  assert.ok(wallMatches.some((i) => i.id === 'p1'));
  assert.ok(wallMatches.some((i) => i.id === 'f1'));

  const paidCalligraphy = filterAndSortItems(DEFAULT_ITEMS, 'paid', 'Islamic Calligraphy', '');
  assert.equal(paidCalligraphy.length, 1);
  assert.equal(paidCalligraphy[0].id, 'p2');
});

test('scoreItem boosts ownerUploaded items matching query', () => {
  const uploaded = { ...DEFAULT_ITEMS[2], ownerUploaded: true };
  const regular = { ...DEFAULT_ITEMS[2], ownerUploaded: false };
  assert.ok(scoreItem(uploaded, 'mandala') > scoreItem(regular, 'mandala'));
});

test('buildReadyWhatsAppMessage omits quantity for DXF File Only and includes it for physical material', () => {
  const digitalMsg = buildReadyWhatsAppMessage({
    item: DEFAULT_ITEMS[2],
    width: '4',
    height: '6',
    unit: 'Feet',
    material: 'DXF File Only',
    qty: '3',
    speed: '10h Standard',
    expressFee: 500,
    name: 'Ali',
    phone: '03001234567',
    notes: 'Gujar Khan',
  });
  assert.equal(digitalMsg.includes('Quantity:'), false);
  assert.ok(digitalMsg.includes('PKR 1,400'));

  const steelMsg = buildReadyWhatsAppMessage({
    item: DEFAULT_ITEMS[2],
    width: '4',
    height: '6',
    unit: 'Feet',
    material: 'MS Mild Steel',
    qty: '3',
    speed: '4h Express',
    expressFee: 500,
    name: 'Ali',
    phone: '03001234567',
    notes: 'Gujar Khan',
  });
  assert.ok(steelMsg.includes('Quantity: 3'));
  assert.ok(steelMsg.includes('Express Fee: 500 PKR'));
});

test('buildCustomWhatsAppMessage formats custom brief properly', () => {
  const msg = buildCustomWhatsAppMessage({
    text: 'Bismillah Calligraphy DXF',
    type: 'Islamic Calligraphy',
    width: '3',
    height: '2',
    unit: 'Feet',
    material: 'DXF File Only',
    qty: '1',
    speed: '4h Express',
    expressFee: 300,
    photoName: 'sketch.png',
    name: 'Hamza',
    phone: '03055330894',
    notes: 'Connected stencil',
  });
  assert.ok(msg.includes('Bismillah Calligraphy DXF'));
  assert.ok(msg.includes('Reference Photo: sketch.png'));
  assert.ok(msg.includes('Owner Express Fee: 300 PKR'));
});

test('formatSlugFilename and buildR12DxfContent produce valid outputs', () => {
  assert.equal(formatSlugFilename('Bismillah Mini Plaque Free DXF'), 'bismillah-mini-plaque-free-dxf.dxf');
  const dxf = buildR12DxfContent();
  assert.ok(dxf.startsWith('0\nSECTION\n2\nENTITIES'));
  assert.ok(dxf.endsWith('0\nENDSEC\n0\nEOF'));
});
