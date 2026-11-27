import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_GALLERY_ITEMS,
  isValidImageSource,
  loadCustomGalleryItems,
  saveCustomGalleryItems,
  validateNewGalleryItem,
} from './galleryStore';

test('default gallery contains 4 curated Indian dish images from the menu', () => {
  assert.equal(DEFAULT_GALLERY_ITEMS.length, 4);
  for (const item of DEFAULT_GALLERY_ITEMS) {
    assert.ok(item.imageUrl.startsWith('/src/assets/images/'));
    assert.ok(item.title.length > 0);
  }
});

test('image source validator accepts valid URLs, local paths, and data URIs', () => {
  assert.equal(isValidImageSource('https://example.com/curry.jpg'), true);
  assert.equal(isValidImageSource('/assets/dish.jpg'), true);
  assert.equal(isValidImageSource('data:image/png;base64,abc123'), true);
  assert.equal(isValidImageSource(''), false);
  assert.equal(isValidImageSource('javascript:alert(1)'), false);
});

test('validateNewGalleryItem rejects missing title or invalid URL and accepts valid items', () => {
  const badTitle = validateNewGalleryItem({
    title: '   ',
    category: 'Grillad',
    imageUrl: 'https://example.com/naan.jpg',
  });
  assert.equal(badTitle.ok, false);

  const badUrl = validateNewGalleryItem({
    title: 'Palak Panir',
    category: 'Vegetarisk',
    imageUrl: 'not-a-url',
  });
  assert.equal(badUrl.ok, false);

  const valid = validateNewGalleryItem({
    title: 'Palak Panir',
    category: 'Vegetarisk Rätter',
    price: '240:-',
    imageUrl: 'https://example.com/palak.jpg',
  });
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.item.title, 'Palak Panir');
    assert.equal(valid.item.price, '240:-');
    assert.equal(valid.item.isCustom, true);
  }
});

test('save and load custom gallery items round-trip cleanly with storage', () => {
  const store = new Map<string, string>();
  const mockStorage = {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
  };

  const created = validateNewGalleryItem({
    title: 'Nihari',
    category: 'Smaka Av Bangaliska Varmrätter',
    price: '289:-',
    imageUrl: 'data:image/jpeg;base64,/9j/4AAQ',
  });
  assert.equal(created.ok, true);
  if (!created.ok) return;

  const saved = saveCustomGalleryItems([...DEFAULT_GALLERY_ITEMS, created.item], mockStorage);
  assert.equal(saved, true);

  const loaded = loadCustomGalleryItems(mockStorage);
  assert.equal(loaded.length, 1);
  assert.equal(loaded[0].title, 'Nihari');
  assert.equal(loaded[0].price, '289:-');
});
