import heroSalonImg from '../assets/images/hero_pet_epoque_salon_1797616262311.jpg';
import europeanStylingImg from '../assets/images/slider_european_styling_1797616261524.jpg';
import spaHydrotherapyImg from '../assets/images/slider_spa_hydrotherapy_1797616262898.jpg';
import asianFusionMalteseImg from '../assets/images/gallery_asian_fusion_maltese_1797616261479.jpg';
import felineCareImg from '../assets/images/gallery_feline_care_1797616264218.jpg';
import boutiqueCollectionImg from '../assets/images/gallery_boutique_collection_1797616262010.jpg';

export const LOGO_URL = `${import.meta.env.BASE_URL}assets/aistudio/Pet_Epoque_Grooming_Logo_3812024a.png`;
export const BOUTIQUE_IMAGE_URL = boutiqueCollectionImg;

export interface HeroSlide {
  id: string;
  indexLabel: string;
  kicker: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  technique: string;
}

export type GalleryCategory =
  | 'All Photos'
  | 'Asian Fusion'
  | 'European Craft'
  | 'Spa & Feline'
  | 'Boutique';

export interface GalleryPhoto {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All Photos'>;
  subject: string;
  dateLabel: string;
  image: string;
  alt: string;
  aspect: 'wide' | 'standard';
  stylistNote: string;
  serviceMatch: string;
}

export interface GroomingService {
  number: string;
  title: string;
  tagline: string;
  duration: string;
  startingPrice: string;
  description: string;
  highlights: string[];
}

export interface BoutiqueItem {
  id: string;
  name: string;
  category: string;
  price: string;
  note: string;
}

export interface ClientReview {
  id: string;
  author: string;
  petInfo: string;
  service: string;
  quote: string;
  date: string;
}

export const SALON_INFO = {
  name: 'Pet Epoque',
  neighborhood: 'Flagami · West Miami',
  address: '4700 NW 7th St #3, Miami, FL 33126',
  phone: '(786) 477-9373',
  facebookPhotosUrl: 'https://web.facebook.com/PetEpoque/photos',
  facebookUrl: 'https://www.facebook.com/petepoque',
  rating: '4.5',
  reviewCount: '110+',
  hours: [
    { days: 'Monday – Friday', time: '8:30 AM – 7:00 PM' },
    { days: 'Saturday', time: '9:00 AM – 5:30 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'asian-fusion-atelier',
    indexLabel: '01',
    kicker: 'Asian Fusion Atelier · Miami',
    title: 'Sculpted coat artistry for dogs and cats',
    subtitle:
      'Signature Korean and Japanese teddy-bear silhouettes, plush leg columns, and calm one-on-one handling in Flagami.',
    image: heroSalonImg,
    alt: 'Apricot toy poodle with rounded Asian fusion teddy bear trim sitting on a sunlit travertine grooming table at Pet Epoque',
    technique: 'Hand-scissored round facial framing & plush body silhouette',
  },
  {
    id: 'european-breed-craft',
    indexLabel: '02',
    kicker: 'European & American Breed Craft',
    title: 'Crisp lines tailored to every breed standard',
    subtitle:
      'From hand-stripped wire coats to balanced show-inspired trims, every cut honors your companion’s natural structure.',
    image: europeanStylingImg,
    alt: 'Silver miniature schnauzer standing on a stone plinth with crisp European breed-standard coat and furnishings',
    technique: 'Precision clipper blending & sculpted furnishings',
  },
  {
    id: 'botanical-spa-ritual',
    indexLabel: '03',
    kicker: 'Botanical Spa & Hydrotherapy',
    title: 'Gentle bath rituals for sensitive coats and senior pets',
    subtitle:
      'Eucalyptus, oatmeal, and chamomile botanical washes paired with unhurried drying and skin-soothing conditioning.',
    image: spaHydrotherapyImg,
    alt: 'White Bichon Frise relaxing in a warm botanical bubble bath beside eucalyptus and apothecary shampoo bottles',
    technique: 'Warm micro-bubble soak & botanical oat conditioning',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'maltese-teddy-bow',
    title: 'Cloud Teddy Maltese Trim',
    category: 'Asian Fusion',
    subject: 'Maltese · Korean Fusion',
    dateLabel: 'Featured Portfolio',
    image: asianFusionMalteseImg,
    alt: 'Snow-white Maltese dog styled in a rounded Korean Asian fusion cut wearing a forest green linen bow',
    aspect: 'wide',
    stylistNote:
      'Full hand-scissored rounded muzzle, beveled ear tips, and velvety cloud coat finished with a custom forest-green linen bow.',
    serviceMatch: '01. Asian Fusion & Korean Styling',
  },
  {
    id: 'apricot-poodle-atelier',
    title: 'Apricot Toy Poodle Silhouette',
    category: 'Asian Fusion',
    subject: 'Toy Poodle · Teddy Bear Cut',
    dateLabel: 'Salon Transformation',
    image: heroSalonImg,
    alt: 'Apricot toy poodle with balanced spherical head and plush legs resting on a travertine table',
    aspect: 'standard',
    stylistNote:
      'Fluff-dried curly coat shaped into balanced oval proportions with clean sanitary trim and rounded paws.',
    serviceMatch: '01. Asian Fusion & Korean Styling',
  },
  {
    id: 'silver-schnauzer-standard',
    title: 'European Miniature Schnauzer',
    category: 'European Craft',
    subject: 'Miniature Schnauzer · Breed Cut',
    dateLabel: 'Breed Standard',
    image: europeanStylingImg,
    alt: 'Silver miniature schnauzer with sharp European coat lines and clean brow furnishings',
    aspect: 'standard',
    stylistNote:
      'Crisp jacket contour, distinct underline, and hand-trimmed eyebrows and beard angled to accentuate expression.',
    serviceMatch: '02. European & American Breed Grooming',
  },
  {
    id: 'bichon-botanical-soak',
    title: 'Eucalyptus & Oat Spa Bath',
    category: 'Spa & Feline',
    subject: 'Bichon Frise · Hydrotherapy',
    dateLabel: 'Spa Ritual',
    image: spaHydrotherapyImg,
    alt: 'White Bichon Frise resting peacefully in a porcelain spa tub with botanical microbubbles',
    aspect: 'wide',
    stylistNote:
      'Warm infused bath using gentle plant-derived cleansers to brighten white coats and calm seasonal Miami skin irritation.',
    serviceMatch: '03. Botanical Spa & Hydrotherapy',
  },
  {
    id: 'silver-persian-lounge',
    title: 'Calm Feline Detangling Session',
    category: 'Spa & Feline',
    subject: 'Silver Persian · Feline Care',
    dateLabel: 'Quiet Feline Suite',
    image: felineCareImg,
    alt: 'Silver shaded Persian cat with brushed, silky long coat relaxing on an oatmeal linen cushion',
    aspect: 'standard',
    stylistNote:
      'Low-noise feline-only appointment featuring gentle undercoat carding, sanitary trim, and nail tip smoothing.',
    serviceMatch: '04. Feline Grooming, Daycare & Boarding',
  },
  {
    id: 'atelier-boutique-shelf',
    title: 'Curated Leather & Coat Care Shelf',
    category: 'Boutique',
    subject: 'Flagami Pet Boutique',
    dateLabel: 'In-Salon Collection',
    image: boutiqueCollectionImg,
    alt: 'Full-grain leather collars, solid brass leashes, botanical coat mists, and wool blankets on limestone shelves',
    aspect: 'standard',
    stylistNote:
      'Handpicked everyday essentials stocked in our Flagami boutique: vegetable-tanned collars, brass leashes, and coat mists.',
    serviceMatch: '03. Botanical Spa & Hydrotherapy',
  },
];

export const GROOMING_SERVICES: GroomingService[] = [
  {
    number: '01.',
    title: 'Asian Fusion & Korean Styling',
    tagline: 'Playful rounded silhouettes, plush columns, and expressive facial framing.',
    duration: '120 – 150 min',
    startingPrice: 'From $85',
    description:
      'Ideal for Poodles, Maltese, Bichon Frise, Shih Tzus, and Doodle companions. Our stylists hand-scissor balanced proportions that keep coats soft and manageable between visits.',
    highlights: [
      'Custom teddy-bear or donut muzzle shaping',
      'Hand-scissored columnar legs and rounded paws',
      'Coat-specific volume blow-dry and finishing mist',
    ],
  },
  {
    number: '02.',
    title: 'European & American Breed Grooming',
    tagline: 'Classic breed silhouettes executed with calm precision.',
    duration: '90 – 120 min',
    startingPrice: 'From $75',
    description:
      'Tailored trims respecting American and European breed standards for terriers, spaniels, schnauzers, and sporting breeds, adapted smoothly for family comfort.',
    highlights: [
      'Breed-accurate topline and furnishing symmetry',
      'Gentle nail dremeling, pad trim, and ear cleaning',
      'Extra patience for senior and first-time puppies',
    ],
  },
  {
    number: '03.',
    title: 'Botanical Spa & Hydrotherapy',
    tagline: 'Deep coat hydration and soothing skin care for Miami’s humid climate.',
    duration: '60 – 90 min',
    startingPrice: 'From $55',
    description:
      'Warm botanical bath infusions formulated with colloidal oatmeal, chamomile, and aloe to release trapped undercoat, soothe itchiness, and restore natural coat luster.',
    highlights: [
      'Hypoallergenic botanical shampoo and conditioning mask',
      'Low-shedding undercoat release massage',
      'Shea paw balm and tear-stain facial cleansing',
    ],
  },
  {
    number: '04.',
    title: 'Feline Grooming, Daycare & Boarding',
    tagline: 'Quiet cat appointments, supervised daycare, and cozy overnight stays.',
    duration: 'Custom Scheduling',
    startingPrice: 'From $65',
    description:
      'Dedicated low-stress feline grooming without canine distractions, alongside intimate small-group daycare, pet sitting, and comfortable boarding with attentive staff.',
    highlights: [
      'De-matting, lion cuts, or full brush-out for longhair cats',
      'Supervised daytime play & climate-controlled rest',
      'Direct photo updates during boarding stays',
    ],
  },
];

export const BOUTIQUE_ITEMS: BoutiqueItem[] = [
  {
    id: 'collar-leather',
    name: 'Vegetable-Tanned Leather Collar',
    category: 'Walk & Harness',
    price: '$48',
    note: 'Solid cast-brass buckle · XS to L sizing',
  },
  {
    id: 'leash-brass',
    name: 'Bridle Leather City Leash',
    category: 'Walk & Harness',
    price: '$56',
    note: '6 ft length · Softened grip & swivel clasp',
  },
  {
    id: 'mist-lavender',
    name: 'Lavender & Cedar Coat Mist',
    category: 'Botanical Care',
    price: '$26',
    note: 'Alcohol-free daily detangler · 250 ml amber glass',
  },
  {
    id: 'blanket-herringbone',
    name: 'Woven Herringbone Travel Throw',
    category: 'Lounge & Boarding',
    price: '$64',
    note: 'Machine-washable cotton-wool blend',
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'rev-camila',
    author: 'Camila Mendoza',
    petInfo: 'Owner of Mateo (13-year-old Maltese)',
    service: 'Senior Asian Fusion Trim',
    quote:
      'Mateo used to tremble before grooming, especially as he got older. At Pet Epoque they take extra breaks, never rush him, and his rounded teddy trim always looks clean for weeks.',
    date: 'Miami, FL',
  },
  {
    id: 'rev-daniel',
    author: 'Daniel Delgado',
    petInfo: 'Owner of Otto (Miniature Schnauzer)',
    service: 'European Breed Cut',
    quote:
      'Finding a groomer who understands proper European Schnauzer brows and coat lines is rare. The trim is sharp every visit, pricing is transparent, and Otto walks right in happily.',
    date: 'West Miami, FL',
  },
  {
    id: 'rev-valeria',
    author: 'Valeria Rossi',
    petInfo: 'Owner of Luna (Silver Persian)',
    service: 'Feline Grooming & Boutique',
    quote:
      'Their calm cat handling made all the difference. Zero mats, silky coat, and we picked up a botanical brush and collar from the boutique before heading home.',
    date: 'Coral Gables, FL',
  },
];
