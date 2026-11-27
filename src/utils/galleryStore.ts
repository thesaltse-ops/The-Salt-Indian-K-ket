export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  price?: string;
  imageUrl: string;
  isCustom?: boolean;
}

export const GALLERY_STORAGE_KEY = 'the_salt_gallery_custom_v1';

export const DEFAULT_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-tikka-butter-masala',
    title: 'Tikka Butter Masala',
    category: 'Milda Rätter',
    price: '(225-230):-',
    imageUrl: '/src/assets/images/dish_tikka_butter_masala_1795623964226.jpg',
  },
  {
    id: 'gallery-mix-grill-sizlar',
    title: 'Mix Grill Sizlar',
    category: 'Grillad Rätter',
    price: '269:-',
    imageUrl: '/src/assets/images/dish_tandoori_sizlar_1795623965879.jpg',
  },
  {
    id: 'gallery-lamm-biryani-naan',
    title: 'Lamm Biryani & Garlic Naan',
    category: 'Huset Special & Bröd',
    price: '249:-',
    imageUrl: '/src/assets/images/dish_biryani_naan_1795623965514.jpg',
  },
  {
    id: 'gallery-shahi-lassi-kulfi',
    title: 'Shahi Lassi & Hemgjord Kulfi',
    category: 'Drycker & Desserter',
    price: '79:- / 75:-',
    imageUrl: '/src/assets/images/dish_shahi_lassi_kulfi_1795623965718.jpg',
  },
];

export function isValidImageSource(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('data:image/')
  );
}

export function validateNewGalleryItem(input: {
  title: string;
  category: string;
  price?: string;
  imageUrl: string;
}): { ok: true; item: GalleryItem } | { ok: false; error: string } {
  const title = input.title.trim();
  const category = input.category.trim() || 'The Salt Special';
  const price = input.price?.trim() || undefined;
  const imageUrl = input.imageUrl.trim();

  if (!title) {
    return { ok: false, error: 'Ange ett namn på rätten eller bilden.' };
  }
  if (!isValidImageSource(imageUrl)) {
    return {
      ok: false,
      error: 'Välj en bildfil eller ange en giltig bildlänk (https://... eller /...).',
    };
  }

  return {
    ok: true,
    item: {
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title,
      category,
      price,
      imageUrl,
      isCustom: true,
    },
  };
}

export function loadCustomGalleryItems(storage?: Pick<Storage, 'getItem'>): GalleryItem[] {
  const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!target) return [];
  try {
    const raw = target.getItem(GALLERY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is GalleryItem =>
        Boolean(entry) &&
        typeof entry.id === 'string' &&
        typeof entry.title === 'string' &&
        typeof entry.imageUrl === 'string' &&
        isValidImageSource(entry.imageUrl),
    );
  } catch {
    return [];
  }
}

export function saveCustomGalleryItems(
  items: GalleryItem[],
  storage?: Pick<Storage, 'setItem'>,
): boolean {
  const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!target) return false;
  try {
    const customOnly = items.filter((item) => item.isCustom);
    target.setItem(GALLERY_STORAGE_KEY, JSON.stringify(customOnly));
    return true;
  } catch {
    return false;
  }
}
