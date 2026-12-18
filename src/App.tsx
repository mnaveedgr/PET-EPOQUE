/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import HeroSlider from './components/HeroSlider';
import Navbar from './components/Navbar';
import PhotoGallerySection from './components/PhotoGallerySection';
import ReviewsAndBooking from './components/ReviewsAndBooking';
import ServicesBoutiqueSection from './components/ServicesBoutiqueSection';
import { SALON_INFO } from './data/petEpoqueData';

export default function App() {
  const [selectedService, setSelectedService] = useState(
    '01. Asian Fusion & Korean Styling',
  );

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('.reveal-section'));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const scrollToBooking = () => {
    const target = document.getElementById('booking');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectServiceForBooking = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    scrollToBooking();
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B2241]">
      <Navbar onBookClick={scrollToBooking} />

      <main className="flex-1">
        <HeroSlider onBookClick={scrollToBooking} />
        <PhotoGallerySection onSelectServiceForBooking={handleSelectServiceForBooking} />
        <ServicesBoutiqueSection
          onSelectServiceForBooking={handleSelectServiceForBooking}
        />
        <ReviewsAndBooking selectedService={selectedService} />
      </main>

      <footer className="border-t border-[#E2E6EE] bg-white py-12">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <a
              href="#top"
              aria-label="Back to top of Pet Epoque Grooming"
              className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D40874] rounded-sm"
            >
              <img
                src="/assets/aistudio/Pet_Epoque_Grooming_Logo_3812024a.png"
                alt="Pet Epoque Grooming — Peluqueria de Perros, Gatos y conejos"
                className="h-20 w-auto object-contain"
              />
            </a>
            <div>
              <p className="text-xs font-semibold text-[#D40874]">
                Peluquería de Perros, Gatos y Conejos · Mascotas
              </p>
              <p className="mt-1 text-xs text-[#4A5568]">
                {SALON_INFO.address} <span aria-hidden="true">·</span> {SALON_INFO.phone}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#0B2241]">
            <a href="#gallery" className="hover:text-[#D40874] transition-colors">
              Gallery
            </a>
            <a href="#services" className="hover:text-[#D40874] transition-colors">
              Services
            </a>
            <a href="#boutique" className="hover:text-[#D40874] transition-colors">
              Boutique
            </a>
            <a
              href={SALON_INFO.facebookPhotosUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D40874] hover:text-[#B50662] transition-colors"
            >
              Facebook Photos
            </a>
            <span className="text-[#4A5568] tabular-nums">
              © {new Date().getFullYear()} Pet Epoque Grooming
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
