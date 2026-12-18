import { ArrowUpRight, ChevronLeft, ChevronRight, Grid, SlidersHorizontal, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  GALLERY_PHOTOS,
  GalleryCategory,
  GalleryPhoto,
  SALON_INFO,
} from '../data/petEpoqueData';

interface PhotoGallerySectionProps {
  onSelectServiceForBooking: (serviceName: string) => void;
}

const CATEGORIES: GalleryCategory[] = [
  'All Photos',
  'Asian Fusion',
  'European Craft',
  'Spa & Feline',
  'Boutique',
];

export default function PhotoGallerySection({
  onSelectServiceForBooking,
}: PhotoGallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All Photos');
  const [viewMode, setViewMode] = useState<'slider' | 'grid'>('slider');
  const [sliderOffset, setSliderOffset] = useState(0);
  const [lightboxPhotoId, setLightboxPhotoId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredPhotos = useMemo(() => {
    if (activeCategory === 'All Photos') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((photo) => photo.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    setSliderOffset(0);
  }, [activeCategory, viewMode]);

  const lightboxIndex = useMemo(() => {
    if (!lightboxPhotoId) return -1;
    return filteredPhotos.findIndex((p) => p.id === lightboxPhotoId);
  }, [filteredPhotos, lightboxPhotoId]);

  const activeLightboxPhoto: GalleryPhoto | null =
    lightboxIndex >= 0 ? filteredPhotos[lightboxIndex] : null;

  useEffect(() => {
    if (!activeLightboxPhoto) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxPhotoId(null);
      } else if (event.key === 'ArrowRight') {
        const nextIdx = (lightboxIndex + 1) % filteredPhotos.length;
        setLightboxPhotoId(filteredPhotos[nextIdx].id);
      } else if (event.key === 'ArrowLeft') {
        const prevIdx =
          (lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
        setLightboxPhotoId(filteredPhotos[prevIdx].id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeLightboxPhoto, lightboxIndex, filteredPhotos]);

  const maxSliderStep = Math.max(0, filteredPhotos.length - 1);

  const handleSliderPrev = () => {
    setSliderOffset((prev) => (prev <= 0 ? maxSliderStep : prev - 1));
  };

  const handleSliderNext = () => {
    setSliderOffset((prev) => (prev >= maxSliderStep ? 0 : prev + 1));
  };

  const handleBookFromLightbox = (photo: GalleryPhoto) => {
    setLightboxPhotoId(null);
    onSelectServiceForBooking(photo.serviceMatch);
  };

  return (
    <section
      id="gallery"
      className="reveal-section py-20 lg:py-24 border-b border-[#E2E6EE] bg-white"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E2E6EE]">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#D40874] mb-2">
              Pet Epoque Photo Portfolio <span aria-hidden="true">·</span> Miami Salon Transformations
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B2241] text-balance">
              Fresh coats, breed silhouettes, and calm spa moments
            </h2>
          </div>

          <a
            href={SALON_INFO.facebookPhotosUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D40874] hover:text-[#B50662] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D40874] rounded-sm"
          >
            <span>Browse Full Facebook Photo Archive</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Filter & Slider/Grid Controls */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F6F7FA] rounded-lg w-fit"
            role="tablist"
            aria-label="Filter gallery by grooming specialty"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D40874] ${
                    isSelected
                      ? 'bg-[#D40874] text-white shadow-xs'
                      : 'text-[#0B2241] hover:bg-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <div className="flex items-center gap-1 p-1 bg-[#F6F7FA] rounded-lg">
              <button
                type="button"
                onClick={() => setViewMode('slider')}
                aria-pressed={viewMode === 'slider'}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  viewMode === 'slider'
                    ? 'bg-[#0B2241] text-white shadow-xs'
                    : 'text-[#0B2241] hover:bg-white'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Slider</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-pressed={viewMode === 'grid'}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#0B2241] text-white shadow-xs'
                    : 'text-[#0B2241] hover:bg-white'
                }`}
              >
                <Grid className="w-3.5 h-3.5" />
                <span>Grid</span>
              </button>
            </div>
          </div>
        </div>

        {/* View Mode 1: Interactive Horizontal Carousel Slider */}
        {viewMode === 'slider' ? (
          <div className="mt-8">
            <div className="overflow-hidden">
              <div
                className="flex gap-6 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] [--slide-step:calc(100%+24px)] md:[--slide-step:calc(50%+12px)]"
                style={{
                  transform: `translate3d(calc(-${sliderOffset} * var(--slide-step)), 0, 0)`,
                }}
              >
                {filteredPhotos.map((photo, index) => {
                  const isFailed = failedImages[photo.id];
                  return (
                    <article
                      key={photo.id}
                      className="w-full md:w-[calc(50%-12px)] lg:w-[calc(50%-12px)] shrink-0 group"
                    >
                      <button
                        type="button"
                        onClick={() => setLightboxPhotoId(photo.id)}
                        className="w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D40874] rounded-xl"
                      >
                        <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#F6F7FA] border border-[#E2E6EE]">
                          {isFailed ? (
                            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F6F7FA] to-[#E2E6EE]">
                              <span className="font-display text-xl text-[#0B2241]">
                                {photo.title}
                              </span>
                              <span className="mt-1 text-xs text-[#4A5568]">{photo.subject}</span>
                            </div>
                          ) : (
                            <img
                              src={photo.image}
                              alt={photo.alt}
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setFailedImages((prev) => ({ ...prev, [photo.id]: true }))
                              }
                              className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                            />
                          )}
                        </div>

                        <div className="mt-4 flex items-baseline justify-between gap-4">
                          <div>
                            <p className="text-xs font-medium text-[#D40874]">
                              {photo.category} <span aria-hidden="true">·</span> {photo.subject}
                            </p>
                            <h3 className="mt-1 font-display text-2xl font-semibold text-[#0B2241] group-hover:text-[#D40874] transition-colors">
                              {photo.title}
                            </h3>
                          </div>
                          <span className="text-xs text-[#4A5568] tabular-nums shrink-0">
                            0{index + 1} / 0{filteredPhotos.length}
                          </span>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-[#4A5568] line-clamp-2">
                          {photo.stylistNote}
                        </p>
                      </button>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* Slider Controls & Progress */}
            <div className="mt-8 pt-6 border-t border-[#E2E6EE] flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {filteredPhotos.map((photo, idx) => (
                  <button
                    key={photo.id}
                    type="button"
                    aria-label={`Jump to ${photo.title}`}
                    onClick={() => setSliderOffset(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === sliderOffset
                        ? 'w-8 bg-[#D40874]'
                        : 'w-3 bg-[#E2E6EE] hover:bg-[#0B2241]'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleSliderPrev}
                  aria-label="Previous gallery photo"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-md border border-[#0B2241] bg-white text-[#0B2241] hover:bg-[#0B2241] hover:text-white transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D40874]"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleSliderNext}
                  aria-label="Next gallery photo"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-md border border-[#0B2241] bg-white text-[#0B2241] hover:bg-[#0B2241] hover:text-white transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D40874]"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* View Mode 2: Asymmetric Editorial Bento Grid */
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPhotos.map((photo) => {
              const isWide = photo.aspect === 'wide' && filteredPhotos.length > 2;
              const isFailed = failedImages[photo.id];
              return (
                <article
                  key={photo.id}
                  className={`group ${isWide ? 'md:col-span-2' : 'col-span-1'}`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxPhotoId(photo.id)}
                    className="w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D40874] rounded-xl"
                  >
                    <div
                      className={`relative w-full rounded-xl overflow-hidden bg-[#F6F7FA] border border-[#E2E6EE] ${
                        isWide ? 'aspect-[16/9]' : 'aspect-[4/3]'
                      }`}
                    >
                      {isFailed ? (
                        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F6F7FA] to-[#E2E6EE]">
                          <span className="font-display text-xl text-[#0B2241]">
                            {photo.title}
                          </span>
                          <span className="mt-1 text-xs text-[#4A5568]">{photo.subject}</span>
                        </div>
                      ) : (
                        <img
                          src={photo.image}
                          alt={photo.alt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [photo.id]: true }))
                          }
                          className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                        />
                      )}
                    </div>

                    <div className="mt-3.5">
                      <p className="text-xs font-medium text-[#D40874]">
                        {photo.category} <span aria-hidden="true">·</span> {photo.subject}{' '}
                        <span aria-hidden="true">·</span> {photo.dateLabel}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-semibold text-[#0B2241] group-hover:text-[#D40874] transition-colors">
                        {photo.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#4A5568]">
                        {photo.stylistNote}
                      </p>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox Viewer */}
      {activeLightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxPhoto.title}
          className="fixed inset-0 z-50 bg-[#0B2241]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxPhotoId(null)}
        >
          <div
            className="relative w-full max-w-5xl bg-white rounded-xl overflow-hidden border border-[#E2E6EE] grid grid-cols-1 lg:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxPhotoId(null)}
              aria-label="Close lightbox"
              className="absolute top-3 right-3 z-20 w-10 h-10 inline-flex items-center justify-center rounded-md bg-[#0B2241] text-white hover:bg-[#D40874] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D40874]"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="lg:col-span-8 bg-[#0B2241] relative aspect-[4/3] lg:aspect-auto lg:min-h-[500px]">
              <img
                src={activeLightboxPhoto.image}
                alt={activeLightboxPhoto.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              {filteredPhotos.length > 1 && (
                <div className="absolute bottom-4 right-4 flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous photo in lightbox"
                    onClick={() => {
                      const prevIdx =
                        (lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
                      setLightboxPhotoId(filteredPhotos[prevIdx].id);
                    }}
                    className="w-10 h-10 inline-flex items-center justify-center rounded-md bg-[#0B2241]/90 text-white hover:bg-[#D40874] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo in lightbox"
                    onClick={() => {
                      const nextIdx = (lightboxIndex + 1) % filteredPhotos.length;
                      setLightboxPhotoId(filteredPhotos[nextIdx].id);
                    }}
                    className="w-10 h-10 inline-flex items-center justify-center rounded-md bg-[#0B2241]/90 text-white hover:bg-[#D40874] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between bg-white">
              <div>
                <p className="text-xs font-semibold text-[#D40874]">
                  {activeLightboxPhoto.category} <span aria-hidden="true">·</span>{' '}
                  {activeLightboxPhoto.subject}
                </p>
                <h3 className="mt-2 font-display text-3xl font-semibold text-[#0B2241]">
                  {activeLightboxPhoto.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#4A5568]">
                  {activeLightboxPhoto.stylistNote}
                </p>

                <div className="mt-6 pt-5 border-t border-[#E2E6EE]">
                  <p className="text-xs text-[#4A5568]">Recommended Service</p>
                  <p className="mt-1 text-sm font-semibold text-[#0B2241]">
                    {activeLightboxPhoto.serviceMatch}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => handleBookFromLightbox(activeLightboxPhoto)}
                  className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#D40874] hover:bg-[#B50662] rounded-md transition-colors duration-150 cursor-pointer"
                >
                  Request This Style
                </button>
                <p className="text-xs text-center text-[#4A5568] tabular-nums">
                  Photo 0{lightboxIndex + 1} of 0{filteredPhotos.length}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
