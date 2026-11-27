import test from 'node:test';
import assert from 'node:assert/strict';
import {
  countMenuItems,
  filterMenuCategories,
  formatDietaryTags,
  getDefaultWeekdayId,
  getLunchMenuByDay,
  LUNCH_DAYS,
  MENU_CATEGORIES,
} from './menuFilter';
import { ORDER_LABEL, ORDER_URL } from '../data/menuData';

test('external order link and label match user specification exactly', () => {
  assert.equal(ORDER_URL, 'https://shop.logicash.se/order/2388');
  assert.equal(ORDER_LABEL, 'Beställ Och Ta Med');
});

test('all menu categories and lunch days are populated with exact PDF items', () => {
  assert.equal(MENU_CATEGORIES.length, 8);
  assert.equal(countMenuItems(MENU_CATEGORIES), 185);
  assert.equal(LUNCH_DAYS.length, 5);
  for (const day of LUNCH_DAYS) {
    assert.equal(day.dishes.length, 8);
  }
});

test('spot-check exact dish names and prices from PDFs', () => {
  const allItems = MENU_CATEGORIES.flatMap((c) => c.groups.flatMap((g) => g.items));
  const findItem = (id: string) => allItems.find((i) => i.id === id);

  assert.equal(findItem('papadam')?.price, '65:-');
  assert.equal(findItem('tbm-chicken')?.price, '(225-230):-');
  assert.equal(findItem('nihari')?.price, '289:-');
  assert.equal(findItem('special-thali')?.price, '289:-');
  assert.equal(findItem('special-thali')?.dineInOnly, true);
  assert.equal(findItem('kulfi')?.price, '75:-');
  assert.equal(findItem('shahi-lassi')?.price, '79:-');
  assert.equal(findItem('salt-avo-shakes')?.price, '89:-');
  assert.equal(findItem('perlenbacher')?.price, '49:-');
});

test('search query searches across all categories and matches prices and names', () => {
  const kulfiResults = filterMenuCategories(MENU_CATEGORIES, 'forratter', 'Kulfi', 'alla');
  assert.equal(countMenuItems(kulfiResults), 1);
  assert.equal(kulfiResults[0].groups[0].items[0].price, '75:-');

  const nihariResults = filterMenuCategories(MENU_CATEGORIES, 'forratter', 'Nihari', 'alla');
  assert.equal(countMenuItems(nihariResults), 1);
  assert.equal(nihariResults[0].groups[0].items[0].price, '289:-');
});

test('dietary filter restricts results to matching tags within selected category', () => {
  const vegStarters = filterMenuCategories(MENU_CATEGORIES, 'forratter', '', 'vegetarisk');
  const count = countMenuItems(vegStarters);
  assert.ok(count > 0 && count < 15);
  for (const item of vegStarters[0].groups[0].items) {
    assert.ok(item.tags?.includes('vegetarisk') || item.tags?.includes('vegansk'));
  }
});

test('lunch day lookup and weekday defaults work reliably', () => {
  assert.equal(getLunchMenuByDay('torsdag').dishes[0].name, '1. Chicken Curry(mild)');
  assert.equal(getLunchMenuByDay('fredag').dishes[3].price, '109:-');
  // Monday = 1, Saturday = 6 -> Monday fallback
  assert.equal(getDefaultWeekdayId(new Date('2026-11-23T10:00:00')), 'mandag');
  assert.equal(getDefaultWeekdayId(new Date('2026-11-26T10:00:00')), 'torsdag');
  assert.equal(getDefaultWeekdayId(new Date('2026-11-28T10:00:00')), 'mandag');
});

test('dietary tag formatting uses clean typographic separators without badges', () => {
  assert.equal(formatDietaryTags(['vegetarisk', 'mild']), 'Vegetarisk · Mild');
  assert.equal(formatDietaryTags([]), '');
});
