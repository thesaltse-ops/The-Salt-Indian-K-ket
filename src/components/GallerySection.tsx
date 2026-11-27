import React, { useEffect, useRef, useState } from 'react';
import { ImagePlus, Trash2, Upload, X } from 'lucide-react';
import {
  DEFAULT_GALLERY_ITEMS,
  loadCustomGalleryItems,
  saveCustomGalleryItems,
  validateNewGalleryItem,
  type GalleryItem,
} from '../utils/galleryStore';
import { RoyalDivider } from './RoyalCrest';

async function fileToOptimizedDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Kunde inte läsa filen.'));
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) {
        reject(new Error('Tom bildfil.'));
        return;
      }
      const img = new Image();
      img.onload = () => {
        const maxWidth = 1200;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(result);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.onerror = () => resolve(result);
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

function GalleryCardImage({ item }: { item: GalleryItem }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#18130D] p-6 text-center">
        <span className="font-display text-2xl font-semibold text-[#EBD282]">{item.title}</span>
        <span className="mt-1 text-xs text-[#B7AC9A]">{item.category}</span>
      </div>
    );
  }

  return (
    <img
      src={item.imageUrl}
      alt={`${item.title} — ${item.category}`}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
    />
  );
}

export function GallerySection() {
  const [items, setItems] = useState<GalleryItem[]>(() => [
    ...DEFAULT_GALLERY_ITEMS,
    ...loadCustomGalleryItems(),
  ]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [fileName, setFileName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [activeLightbox, setActiveLightbox] = useState<GalleryItem | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!activeLightbox) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveLightbox(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeLightbox]);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Välj en giltig bildfil (JPG, PNG eller WebP).');
      return;
    }
    try {
      const dataUrl = await fileToOptimizedDataUrl(file);
      setImageUrl(dataUrl);
      setFileName(file.name);
      if (!title.trim()) {
        setTitle(file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' '));
      }
      setErrorMsg('');
    } catch {
      setErrorMsg('Kunde inte bearbeta bildfilen. Prova en annan bild.');
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validation = validateNewGalleryItem({ title, category, price, imageUrl });
    if (!validation.ok) {
      setErrorMsg(validation.error);
      return;
    }

    const updated = [...items, validation.item];
    const saved = saveCustomGalleryItems(updated);
    if (!saved) {
      setErrorMsg('Lagringsutrymmet i webbläsaren är fullt. Ta bort en äldre bild eller använd en bildlänk.');
      return;
    }

    setItems(updated);
    setTitle('');
    setCategory('');
    setPrice('');
    setImageUrl('');
    setFileName('');
    setErrorMsg('');
    setIsFormOpen(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRemove = (id: string) => {
    const updated = items.filter((item) => item.id !== id);
    setItems(updated);
    saveCustomGalleryItems(updated);
    if (activeLightbox?.id === id) {
      setActiveLightbox(null);
    }
  };

  const gridColsClass =
    items.length > 4 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-2';

  return (
    <section id="galleri" className="scroll-mt-20 border-b border-[#D4AF37]/20 bg-[#090807] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <div>
            <p className="text-xs font-medium tracking-widest uppercase text-[#D4AF37]">
              Från Vårt Kök
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#F5EFE6] [text-wrap:balance]">
              Kulinariskt Galleri
            </h2>
            <p className="mt-2 max-w-xl text-sm sm:text-base text-[#B7AC9A]">
              Ett urval av våra rätter direkt från lerugnen, grytorna och vår juice bar. Lägg enkelt
              till egna bilder när som helst.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setIsFormOpen((prev) => !prev);
              setErrorMsg('');
            }}
            aria-expanded={isFormOpen}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[#D4AF37]/50 bg-[#15110C] px-5 py-2.5 text-sm font-medium text-[#EBD282] whitespace-nowrap shrink-0 transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#090807] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
          >
            <ImagePlus className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{isFormOpen ? 'Stäng formulär' : 'Lägg till bild'}</span>
          </button>
        </div>

        <RoyalDivider className="my-8" />

        {/* Add Image Form Panel */}
        {isFormOpen && (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mb-10 rounded-sm border border-[#D4AF37]/35 bg-[#120F0B] p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#D4AF37]/20 pb-4">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#EBD282]">
                  Lägg till ny bild i galleriet
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#B7AC9A]">
                  Ladda upp en bild från datorn eller mobilen, eller klistra in en bildlänk.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                aria-label="Stäng formulär för att lägga till bild"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm text-[#B7AC9A] hover:text-[#F5EFE6]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label htmlFor="gallery-title" className="block text-xs font-medium uppercase tracking-wider text-[#D4AF37]">
                  Rättens namn / Bildtitel
                </label>
                <input
                  id="gallery-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="T.ex. Chicken Karai eller Mango Lassi"
                  className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#D4AF37]/30 bg-[#090807] px-3.5 py-2 text-sm text-[#F5EFE6] placeholder:text-[#7E7464] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="gallery-category" className="block text-xs font-medium uppercase tracking-wider text-[#D4AF37]">
                    Kategori
                  </label>
                  <input
                    id="gallery-category"
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    placeholder="T.ex. Klassiska Rätter"
                    className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#D4AF37]/30 bg-[#090807] px-3.5 py-2 text-sm text-[#F5EFE6] placeholder:text-[#7E7464] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="gallery-price" className="block text-xs font-medium uppercase tracking-wider text-[#D4AF37]">
                    Pris (valfritt)
                  </label>
                  <input
                    id="gallery-price"
                    type="text"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="T.ex. 240:-"
                    className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#D4AF37]/30 bg-[#090807] px-3.5 py-2 text-sm text-[#F5EFE6] placeholder:text-[#7E7464] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="gallery-file" className="block text-xs font-medium uppercase tracking-wider text-[#D4AF37]">
                  Välj bildfil från enhet
                </label>
                <div className="mt-1.5 flex items-center gap-3">
                  <label
                    htmlFor="gallery-file"
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-sm border border-[#D4AF37]/40 bg-[#1B1610] px-4 py-2 text-sm text-[#F5EFE6] transition-colors hover:border-[#D4AF37] hover:text-[#EBD282]"
                  >
                    <Upload className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                    <span>Välj bildfil</span>
                  </label>
                  <input
                    ref={fileInputRef}
                    id="gallery-file"
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                  <span className="truncate text-xs text-[#B7AC9A]">
                    {fileName || 'Ingen fil vald'}
                  </span>
                </div>
              </div>

              <div>
                <label htmlFor="gallery-url" className="block text-xs font-medium uppercase tracking-wider text-[#D4AF37]">
                  Eller klistra in bildlänk (URL)
                </label>
                <input
                  id="gallery-url"
                  type="url"
                  value={imageUrl.startsWith('data:image/') ? '' : imageUrl}
                  onChange={(e) => {
                    setFileName('');
                    setImageUrl(e.target.value);
                  }}
                  placeholder="https://..."
                  className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#D4AF37]/30 bg-[#090807] px-3.5 py-2 text-sm text-[#F5EFE6] placeholder:text-[#7E7464] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>
            </div>

            {errorMsg && (
              <p role="alert" className="mt-4 text-sm text-[#F2B8B5]">
                {errorMsg}
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="min-h-[44px] rounded-sm border border-[#D4AF37]/25 px-5 py-2 text-sm text-[#B7AC9A] hover:text-[#F5EFE6]"
              >
                Avbryt
              </button>
              <button
                type="submit"
                className="min-h-[44px] rounded-sm border border-[#EBD282]/50 bg-gradient-to-b from-[#E1C158] to-[#B78E23] px-6 py-2 text-sm font-semibold text-[#090807] transition-transform duration-150 hover:-translate-y-0.5"
              >
                Spara till galleriet
              </button>
            </div>
          </form>
        )}

        {/* Gallery Grid */}
        <div className={`grid grid-cols-1 gap-6 sm:gap-8 ${gridColsClass}`}>
          {items.map((item) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-sm border border-[#D4AF37]/25 bg-[#120F0B] transition-colors hover:border-[#D4AF37]/55"
            >
              <button
                type="button"
                onClick={() => setActiveLightbox(item)}
                aria-label={`Förstora bild: ${item.title}`}
                className="relative block aspect-[4/3] w-full overflow-hidden bg-[#0E0B08] focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
              >
                <GalleryCardImage item={item} />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-40" />
              </button>

              <div className="flex items-start justify-between gap-4 p-5">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#F5EFE6]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#B7AC9A] tabular-nums">
                    {[item.category, item.price].filter(Boolean).join(' · ')}
                  </p>
                </div>

                {item.isCustom && (
                  <button
                    type="button"
                    onClick={() => handleRemove(item.id)}
                    aria-label={`Ta bort '${item.title}'`}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-sm border border-[#D4AF37]/25 px-3 py-1.5 text-xs text-[#B7AC9A] transition-colors hover:border-[#F2B8B5]/50 hover:text-[#F2B8B5]"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Ta bort</span>
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Dialog */}
      {activeLightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightbox.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setActiveLightbox(null)}
        >
          <div
            className="relative max-w-3xl w-full overflow-hidden rounded-sm border border-[#D4AF37]/40 bg-[#120F0B]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveLightbox(null)}
              aria-label="Stäng bildvisning"
              className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#D4AF37]/40 bg-[#090807]/85 text-[#F5EFE6] hover:text-[#EBD282]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="aspect-[4/3] w-full bg-[#090807]">
              <img
                src={activeLightbox.imageUrl}
                alt={activeLightbox.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex items-baseline justify-between gap-4 border-t border-[#D4AF37]/20 px-6 py-4">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#F5EFE6]">
                  {activeLightbox.title}
                </h3>
                <p className="text-xs text-[#B7AC9A]">{activeLightbox.category}</p>
              </div>
              {activeLightbox.price && (
                <span className="text-base font-semibold text-[#EBD282] tabular-nums">
                  {activeLightbox.price}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
