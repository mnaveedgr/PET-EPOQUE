import { ArrowUpRight, CheckCircle2, MapPin, Phone, Star } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { CLIENT_REVIEWS, GROOMING_SERVICES, SALON_INFO } from '../data/petEpoqueData';

interface ReviewsAndBookingProps {
  selectedService: string;
}

interface BookingFormState {
  ownerName: string;
  phoneOrEmail: string;
  petName: string;
  breedAndSpecies: string;
  service: string;
  preferredWindow: string;
  notes: string;
}

export default function ReviewsAndBooking({ selectedService }: ReviewsAndBookingProps) {
  const [formState, setFormState] = useState<BookingFormState>({
    ownerName: '',
    phoneOrEmail: '',
    petName: '',
    breedAndSpecies: '',
    service: selectedService || `${GROOMING_SERVICES[0].number} ${GROOMING_SERVICES[0].title}`,
    preferredWindow: 'Weekday Morning (8:30 AM – 12:00 PM)',
    notes: '',
  });
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedRequest, setSubmittedRequest] = useState<BookingFormState | null>(null);

  useEffect(() => {
    if (selectedService) {
      setFormState((prev) => ({ ...prev, service: selectedService }));
      setSubmittedRequest(null);
    }
  }, [selectedService]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setErrorMessage('');

    const trimmedOwner = formState.ownerName.trim();
    const trimmedContact = formState.phoneOrEmail.trim();
    const trimmedPet = formState.petName.trim();

    if (!trimmedOwner || !trimmedContact || !trimmedPet) {
      setErrorMessage('Please enter your name, phone or email, and your pet’s name.');
      return;
    }

    const isEmail = trimmedContact.includes('@');
    const digitsCount = trimmedContact.replace(/\D/g, '').length;
    if (isEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact)) {
      setErrorMessage('Please enter a valid email address or 10-digit phone number.');
      return;
    }
    if (!isEmail && digitsCount < 7) {
      setErrorMessage('Please enter a valid phone number or email address so we can confirm.');
      return;
    }

    setSubmittedRequest({ ...formState });
  };

  return (
    <>
      {/* Reviews & Miami Social Proof */}
      <section
        id="reviews"
        className="reveal-section py-20 lg:py-24 border-b border-[#E2E6EE] bg-[#F6F7FA]"
      >
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E2E6EE]">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#D40874] mb-2">
                Miami Pet Parent Feedback
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B2241] text-balance">
                Trusted for gentle handling and crisp finishes
              </h2>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="flex items-center gap-0.5 text-[#D40874]" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star key={star} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-sm font-semibold text-[#0B2241] tabular-nums">
                {SALON_INFO.rating} / 5{' '}
                <span className="font-normal text-[#4A5568]">
                  across {SALON_INFO.reviewCount} local reviews
                </span>
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {CLIENT_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="bg-white border border-[#E2E6EE] rounded-xl p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-medium text-[#D40874]">
                    {review.service} <span aria-hidden="true">·</span> {review.date}
                  </p>
                  <p className="mt-4 text-[15px] leading-relaxed text-[#0B2241]">
                    “{review.quote}”
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E2E6EE]">
                  <p className="text-sm font-semibold text-[#0B2241]">{review.author}</p>
                  <p className="text-xs text-[#4A5568]">{review.petInfo}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Visit & Appointment Request */}
      <section id="booking" className="reveal-section py-20 lg:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Salon Details */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#D40874] mb-2">
                Visit Pet Epoque <span aria-hidden="true">·</span> {SALON_INFO.neighborhood}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B2241] text-balance">
                Book your pet’s next salon or boarding stay
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#4A5568]">
                Request an appointment below or call our Flagami front desk directly for same-week
                availability, senior pet accommodations, and boarding check-ins.
              </p>

              <div className="mt-8 space-y-5 pt-6 border-t border-[#E2E6EE]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#D40874] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-[#4A5568]">Address</p>
                    <p className="text-sm font-semibold text-[#0B2241]">{SALON_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#D40874] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-[#4A5568]">Salon Telephone</p>
                    <a
                      href="tel:+17864779373"
                      className="text-sm font-semibold text-[#0B2241] hover:text-[#D40874] tabular-nums transition-colors"
                    >
                      {SALON_INFO.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E2E6EE]">
                <p className="text-xs font-semibold text-[#0B2241] mb-3">Hours of Operation</p>
                <dl className="space-y-2.5">
                  {SALON_INFO.hours.map((entry) => (
                    <div
                      key={entry.days}
                      className="flex items-baseline justify-between gap-4 text-sm"
                    >
                      <dt className="text-[#4A5568]">{entry.days}</dt>
                      <dd className="font-semibold text-[#0B2241] tabular-nums">{entry.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Interactive Appointment Request Form */}
            <div className="lg:col-span-7 bg-[#F6F7FA] border border-[#E2E6EE] rounded-xl p-6 sm:p-8">
              {submittedRequest ? (
                <div className="py-6 animate-fade-slide">
                  <div className="flex items-center gap-2.5 text-[#D40874]">
                    <CheckCircle2 className="w-5 h-5" />
                    <span className="text-sm font-semibold">Appointment Request Prepared</span>
                  </div>
                  <h3 className="mt-3 font-display text-3xl font-semibold text-[#0B2241]">
                    Thank you, {submittedRequest.ownerName}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5568]">
                    We have recorded your request for <strong>{submittedRequest.petName}</strong>{' '}
                    ({submittedRequest.service}). Our Flagami team confirms final arrival times by
                    phone at{' '}
                    <span className="tabular-nums font-semibold text-[#0B2241]">
                      {SALON_INFO.phone}
                    </span>{' '}
                    during business hours.
                  </p>

                  <dl className="mt-6 pt-5 border-t border-[#E2E6EE] grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <dt className="text-xs text-[#4A5568]">Pet &amp; Coat</dt>
                      <dd className="mt-0.5 font-semibold text-[#0B2241]">
                        {submittedRequest.petName}
                        {submittedRequest.breedAndSpecies
                          ? ` · ${submittedRequest.breedAndSpecies}`
                          : ''}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#4A5568]">Preferred Window</dt>
                      <dd className="mt-0.5 font-semibold text-[#0B2241]">
                        {submittedRequest.preferredWindow}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#4A5568]">Contact</dt>
                      <dd className="mt-0.5 font-semibold text-[#0B2241]">
                        {submittedRequest.phoneOrEmail}
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={() => setSubmittedRequest(null)}
                    className="mt-7 px-5 py-2.5 text-xs font-semibold text-white bg-[#0B2241] hover:bg-[#07172E] rounded-md transition-colors cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#0B2241]">
                      Request an Appointment
                    </h3>
                    <p className="mt-1 text-xs text-[#4A5568]">
                      No prepayment required. We confirm time slots by phone or text.
                    </p>
                  </div>

                  {errorMessage && (
                    <div
                      role="alert"
                      className="p-3.5 text-xs font-medium text-red-800 bg-red-50 border border-red-200 rounded-md"
                    >
                      {errorMessage}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="ownerName"
                        className="block text-xs font-semibold text-[#0B2241] mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="ownerName"
                        type="text"
                        required
                        value={formState.ownerName}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, ownerName: e.target.value }))
                        }
                        placeholder="e.g. Sofia Navarro"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E6EE] rounded-md text-[#0B2241] placeholder:text-[#4A5568]/60 focus:outline-none focus:border-[#D40874]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phoneOrEmail"
                        className="block text-xs font-semibold text-[#0B2241] mb-1.5"
                      >
                        Phone or Email
                      </label>
                      <input
                        id="phoneOrEmail"
                        type="text"
                        required
                        value={formState.phoneOrEmail}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, phoneOrEmail: e.target.value }))
                        }
                        placeholder="(786) 555-0192 or email"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E6EE] rounded-md text-[#0B2241] placeholder:text-[#4A5568]/60 focus:outline-none focus:border-[#D40874]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="petName"
                        className="block text-xs font-semibold text-[#0B2241] mb-1.5"
                      >
                        Pet’s Name
                      </label>
                      <input
                        id="petName"
                        type="text"
                        required
                        value={formState.petName}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, petName: e.target.value }))
                        }
                        placeholder="e.g. Coco"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E6EE] rounded-md text-[#0B2241] placeholder:text-[#4A5568]/60 focus:outline-none focus:border-[#D40874]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="breedAndSpecies"
                        className="block text-xs font-semibold text-[#0B2241] mb-1.5"
                      >
                        Breed &amp; Weight
                      </label>
                      <input
                        id="breedAndSpecies"
                        type="text"
                        value={formState.breedAndSpecies}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, breedAndSpecies: e.target.value }))
                        }
                        placeholder="e.g. Toy Poodle, 9 lbs"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E6EE] rounded-md text-[#0B2241] placeholder:text-[#4A5568]/60 focus:outline-none focus:border-[#D40874]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="service"
                        className="block text-xs font-semibold text-[#0B2241] mb-1.5"
                      >
                        Service Selection
                      </label>
                      <select
                        id="service"
                        value={formState.service}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, service: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E6EE] rounded-md text-[#0B2241] focus:outline-none focus:border-[#D40874]"
                      >
                        {GROOMING_SERVICES.map((svc) => {
                          const label = `${svc.number} ${svc.title}`;
                          return (
                            <option key={svc.number} value={label}>
                              {label}
                            </option>
                          );
                        })}
                        <option value="Boutique Fitting & Coat Care">
                          Boutique Fitting &amp; Coat Care
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="preferredWindow"
                        className="block text-xs font-semibold text-[#0B2241] mb-1.5"
                      >
                        Preferred Window
                      </label>
                      <select
                        id="preferredWindow"
                        value={formState.preferredWindow}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, preferredWindow: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E6EE] rounded-md text-[#0B2241] focus:outline-none focus:border-[#D40874]"
                      >
                        <option value="Weekday Morning (8:30 AM – 12:00 PM)">
                          Weekday Morning (8:30 AM – 12:00 PM)
                        </option>
                        <option value="Weekday Afternoon (12:00 PM – 4:00 PM)">
                          Weekday Afternoon (12:00 PM – 4:00 PM)
                        </option>
                        <option value="Weekday Late Afternoon (4:00 PM – 7:00 PM)">
                          Weekday Late Afternoon (4:00 PM – 7:00 PM)
                        </option>
                        <option value="Saturday Appointment (9:00 AM – 5:30 PM)">
                          Saturday Appointment (9:00 AM – 5:30 PM)
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="notes"
                      className="block text-xs font-semibold text-[#0B2241] mb-1.5"
                    >
                      Coat Style or Comfort Notes (Optional)
                    </label>
                    <textarea
                      id="notes"
                      rows={3}
                      value={formState.notes}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, notes: e.target.value }))
                      }
                      placeholder="Share preferred cut length, sensitive skin, or senior care notes."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E6EE] rounded-md text-[#0B2241] placeholder:text-[#4A5568]/60 focus:outline-none focus:border-[#D40874]"
                    />
                  </div>

                  <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="px-6 py-3 text-sm font-semibold text-white bg-[#D40874] hover:bg-[#B50662] rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer"
                    >
                      Send Appointment Request
                    </button>
                    <a
                      href={SALON_INFO.facebookPhotosUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B2241] hover:text-[#D40874] transition-colors"
                    >
                      <span>Facebook Gallery</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
