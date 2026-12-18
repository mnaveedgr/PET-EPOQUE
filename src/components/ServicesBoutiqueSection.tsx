import { ArrowRight, Check } from 'lucide-react';
import { useState } from 'react';
import { BOUTIQUE_ITEMS, GROOMING_SERVICES } from '../data/petEpoqueData';

interface ServicesBoutiqueSectionProps {
  onSelectServiceForBooking: (serviceTitle: string) => void;
}

export default function ServicesBoutiqueSection({
  onSelectServiceForBooking,
}: ServicesBoutiqueSectionProps) {
  const [activeServiceNumber, setActiveServiceNumber] = useState(
    GROOMING_SERVICES[0].number,
  );
  const [boutiqueFailed, setBoutiqueFailed] = useState(false);

  return (
    <>
      {/* Grooming, Spa & Care Services */}
      <section
        id="services"
        className="reveal-section py-20 lg:py-24 border-b border-[#E2E6EE] bg-[#F6F7FA]"
      >
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="max-w-2xl pb-10">
            <p className="text-xs font-semibold text-[#D40874] mb-2">
              Grooming &amp; Pet Care Capabilities
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B2241] text-balance">
              Thoughtful grooming tailored to coat type, temperament, and age
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Editorial Numbered Service List */}
            <div className="lg:col-span-7 divide-y divide-[#E2E6EE] border-y border-[#E2E6EE]">
              {GROOMING_SERVICES.map((service) => {
                const isSelected = activeServiceNumber === service.number;
                const fullTitle = `${service.number} ${service.title}`;
                return (
                  <div key={service.number} className="py-6">
                    <button
                      type="button"
                      onClick={() => setActiveServiceNumber(service.number)}
                      aria-expanded={isSelected}
                      className="w-full text-left flex items-baseline justify-between gap-4 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D40874] rounded-sm"
                    >
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`text-sm font-semibold tabular-nums shrink-0 ${
                            isSelected ? 'text-[#D40874]' : 'text-[#0B2241]'
                          }`}
                        >
                          {service.number}
                        </span>
                        <div>
                          <h3
                            className={`font-display text-2xl sm:text-[26px] font-semibold transition-colors ${
                              isSelected
                                ? 'text-[#D40874]'
                                : 'text-[#0B2241] group-hover:text-[#D40874]'
                            }`}
                          >
                            {service.title}
                          </h3>
                          <p className="mt-1 text-sm text-[#4A5568]">{service.tagline}</p>
                        </div>
                      </div>
                      <span className="text-sm font-semibold text-[#0B2241] tabular-nums whitespace-nowrap shrink-0">
                        {service.startingPrice}
                      </span>
                    </button>

                    {isSelected && (
                      <div className="mt-5 pl-9 animate-fade-slide">
                        <p className="text-[15px] leading-relaxed text-[#0B2241]">
                          {service.description}
                        </p>
                        <ul className="mt-4 space-y-2">
                          {service.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-[#4A5568]"
                            >
                              <Check className="w-4 h-4 text-[#D40874] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E2E6EE]">
                          <span className="text-xs text-[#4A5568] tabular-nums">
                            Typical session <span aria-hidden="true">·</span> {service.duration}
                          </span>
                          <button
                            type="button"
                            onClick={() => onSelectServiceForBooking(fullTitle)}
                            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#D40874] hover:bg-[#B50662] rounded-md transition-colors duration-150 cursor-pointer"
                          >
                            <span>Book This Service</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Right Asymmetric Feature Card */}
            <div className="lg:col-span-5 bg-white border border-[#E2E6EE] rounded-xl p-7 sm:p-8">
              <p className="text-xs font-semibold text-[#D40874]">The Pet Epoque Standard</p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#0B2241]">
                Low-stress care for puppies, seniors, and sensitive companions
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4A5568]">
                Every appointment begins with a quick coat and skin check so our stylists can
                adjust water temperature, drying velocity, and break pacing to your pet’s comfort.
              </p>

              <dl className="mt-6 pt-6 border-t border-[#E2E6EE] space-y-4">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-xs text-[#4A5568]">Walk-In Nail Trim &amp; Paw Tidy</dt>
                  <dd className="text-sm font-semibold text-[#0B2241] tabular-nums">$20</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-xs text-[#4A5568]">Sanitary &amp; Face Trim Refresh</dt>
                  <dd className="text-sm font-semibold text-[#0B2241] tabular-nums">$35</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-xs text-[#4A5568]">De-Shedding Botanical Add-On</dt>
                  <dd className="text-sm font-semibold text-[#0B2241] tabular-nums">$25</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-xs text-[#4A5568]">Small-Group Daycare Pass</dt>
                  <dd className="text-sm font-semibold text-[#0B2241] tabular-nums">$38 / day</dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => onSelectServiceForBooking('01. Asian Fusion & Korean Styling')}
                className="mt-7 w-full py-3 px-4 text-sm font-semibold text-white bg-[#0B2241] hover:bg-[#07172E] rounded-md transition-colors duration-150 cursor-pointer"
              >
                Schedule a Coat Consultation
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Cozy Flagami Boutique */}
      <section
        id="boutique"
        className="reveal-section py-20 lg:py-24 border-b border-[#E2E6EE] bg-white"
      >
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[340px] aspect-[4/3] lg:aspect-auto rounded-xl overflow-hidden bg-[#F6F7FA] border border-[#E2E6EE]">
                {boutiqueFailed ? (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                    <span className="font-display text-2xl text-[#0B2241]">
                      Flagami Pet Boutique
                    </span>
                    <span className="mt-2 text-sm text-[#4A5568]">
                      Collars, leashes, botanical coat mists &amp; travel essentials
                    </span>
                  </div>
                ) : (
                  <img
                    src="/src/assets/images/gallery_boutique_collection_1797616262010.jpg"
                    alt="Handcrafted leather dog collars, solid brass leashes, and botanical coat mists on limestone boutique shelves"
                    referrerPolicy="no-referrer"
                    onError={() => setBoutiqueFailed(true)}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between py-1">
              <div>
                <p className="text-xs font-semibold text-[#D40874] mb-2">
                  In-Salon Boutique <span aria-hidden="true">·</span> Flagami, Miami
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B2241] text-balance">
                  Everyday collars, botanical coat care, and travel comforts
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#4A5568]">
                  Stop by our Flagami shop before or after your pet’s session to explore durable
                  leather walk sets, gentle detangling mists, and soft boarding blankets.
                </p>

                <div className="mt-7 divide-y divide-[#E2E6EE] border-y border-[#E2E6EE]">
                  {BOUTIQUE_ITEMS.map((item) => (
                    <div
                      key={item.id}
                      className="py-4 flex items-baseline justify-between gap-4"
                    >
                      <div>
                        <p className="text-xs font-medium text-[#D40874]">{item.category}</p>
                        <h3 className="mt-0.5 text-base font-semibold text-[#0B2241]">
                          {item.name}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#4A5568]">{item.note}</p>
                      </div>
                      <span className="text-sm font-semibold text-[#0B2241] tabular-nums shrink-0">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onSelectServiceForBooking('Boutique Fitting & Coat Care')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#D40874] hover:bg-[#B50662] rounded-md transition-colors duration-150 cursor-pointer"
                >
                  <span>Reserve Boutique Fitting at Check-In</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
