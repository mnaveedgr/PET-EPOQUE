import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useEffect, useState } from 'react';
import { HERO_SLIDES, SALON_INFO } from '../data/petEpoqueData';

interface HeroSliderProps {
  onBookClick: () => void;
}

const SLIDE_INTERVAL_MS = 6500;

export default function HeroSlider({ onBookClick }: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const currentSlide = HERO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section id="top" className="border-b border-[#E2E6EE] bg-white">
      <div className="max-w-[1200px] mx-auto px-6 pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* Split-screen Hero: Equal-height editorial copy + interactive slider */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Typographic Column */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#D40874] mb-4">
                {SALON_INFO.neighborhood} <span aria-hidden="true">·</span> 4700 NW 7th St #3
              </p>

              <h1
                key={currentSlide.id}
                className="font-display text-[clamp(2.4rem,4.1vw,3.75rem)] leading-[1.06] font-semibold tracking-tight text-[#0B2241] text-balance animate-fade-slide"
              >
                {currentSlide.title}
              </h1>
              <div className="mt-4 h-[3px] w-16 bg-[#D40874] rounded-full" aria-hidden="true" />

              <p className="mt-5 text-[15px] leading-[1.65] text-[#4A5568] max-w-[46ch]">
                {currentSlide.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onBookClick}
                  className="px-6 py-3 text-sm font-semibold text-white bg-[#D40874] hover:bg-[#B50662] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D40874]"
                >
                  Reserve Grooming Session
                </button>
                <a
                  href="#gallery"
                  className="px-5 py-3 text-sm font-semibold text-[#0B2241] border border-[#0B2241] hover:bg-[#0B2241] hover:text-white bg-white rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B2241]"
                >
                  View Photo Portfolio
                </a>
              </div>
            </div>

            {/* Slider Index & Controls anchored cleanly at bottom of left column */}
            <div className="mt-10 pt-6 border-t border-[#E2E6EE]">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2" role="tablist" aria-label="Hero showcase slides">
                  {HERO_SLIDES.map((slide, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Show slide ${slide.indexLabel}: ${slide.kicker}`}
                        onClick={() => setActiveIndex(idx)}
                        className={`px-3 py-2 text-xs font-semibold tabular-nums rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D40874] ${
                          isActive
                            ? 'bg-[#D40874] text-white'
                            : 'bg-[#F6F7FA] text-[#0B2241] hover:bg-[#E2E6EE]'
                        }`}
                      >
                        {slide.indexLabel}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
                    className="w-10 h-10 inline-flex items-center justify-center rounded-md border border-[#E2E6EE] bg-white text-[#0B2241] hover:border-[#0B2241] hover:bg-[#F6F7FA] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D40874]"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous slide"
                    className="w-10 h-10 inline-flex items-center justify-center rounded-md border border-[#E2E6EE] bg-white text-[#0B2241] hover:border-[#0B2241] hover:bg-[#F6F7FA] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D40874]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next slide"
                    className="w-10 h-10 inline-flex items-center justify-center rounded-md border border-[#E2E6EE] bg-white text-[#0B2241] hover:border-[#0B2241] hover:bg-[#F6F7FA] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D40874]"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between text-xs text-[#4A5568]">
                <span className="truncate font-medium text-[#0B2241]">{currentSlide.kicker}</span>
                <span className="tabular-nums shrink-0 ml-4 text-[#D40874] font-semibold">
                  {currentSlide.indexLabel} / 0{HERO_SLIDES.length}
                </span>
              </div>
            </div>
          </div>

          {/* Right Media Slider Frame */}
          <div className="lg:col-span-7">
            <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[470px] rounded-xl overflow-hidden bg-[#F6F7FA] border border-[#E2E6EE]">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                const isFailed = failedImages[slide.id];
                return (
                  <div
                    key={slide.id}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                      isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                    }`}
                  >
                    {isFailed ? (
                      <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F6F7FA] to-[#E2E6EE]">
                        <span className="font-display text-2xl text-[#0B2241]">{slide.kicker}</span>
                        <span className="mt-2 text-sm text-[#4A5568]">{slide.technique}</span>
                      </div>
                    ) : (
                      <img
                        src={slide.image}
                        alt={slide.alt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [slide.id]: true }))
                        }
                        className={`w-full h-full object-cover ${
                          isActive ? 'animate-ken-burns' : ''
                        }`}
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B2241]/85 via-[#0B2241]/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                      <p className="text-xs font-semibold tracking-wide text-[#FF6BB5]">
                        {slide.kicker}
                      </p>
                      <p className="mt-1 text-sm sm:text-base font-medium text-white">
                        {slide.technique}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Full-width 4-column summary strip below hero split */}
        <div className="mt-10 pt-8 border-t border-[#E2E6EE] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs font-medium text-[#D40874]">Local Reputation</p>
            <p className="mt-1 text-lg font-semibold text-[#0B2241] tabular-nums">
              {SALON_INFO.rating} / 5 <span className="text-sm font-normal text-[#4A5568]">({SALON_INFO.reviewCount} reviews)</span>
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#D40874]">Signature Styles</p>
            <p className="mt-1 text-lg font-semibold text-[#0B2241]">
              Asian, European &amp; Classic
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#D40874]">Care Scope</p>
            <p className="mt-1 text-lg font-semibold text-[#0B2241]">
              Dogs, Cats, Rabbits &amp; Boarding
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#D40874]">Salon Hours</p>
            <p className="mt-1 text-lg font-semibold text-[#0B2241] tabular-nums">
              Mon–Sat · 8:30 AM – 7:00 PM
            </p>
          </div>
        </div>
      </div>

      {/* Subtle animated discipline marquee divider */}
      <div className="border-t border-[#E2E6EE] bg-[#0B2241] py-3 overflow-hidden">
        <div className="animate-marquee text-xs font-medium tracking-wide text-white/90">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8 whitespace-nowrap">
              <span>Dog Grooming &amp; Hairdressing</span>
              <span aria-hidden="true" className="text-[#FF55A5]">·</span>
              <span>Cat &amp; Rabbit Grooming</span>
              <span aria-hidden="true" className="text-[#FF55A5]">·</span>
              <span>Asian Fusion &amp; European Styling</span>
              <span aria-hidden="true" className="text-[#FF55A5]">·</span>
              <span>Pet Day Care &amp; Boarding</span>
              <span aria-hidden="true" className="text-[#FF55A5]">·</span>
              <span>Peluquería de Perros, Gatos y Conejos</span>
              <span aria-hidden="true" className="text-[#FF55A5]">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
