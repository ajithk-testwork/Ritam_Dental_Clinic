export type PageRoute =
  | 'home'
  | 'about'
  | 'treatments'
  | 'doctors'
  | 'gallery'
  | 'contact';

export type TreatmentCategory = 'all' | 'restorative' | 'orthodontics' | 'cosmetic';

export interface Treatment {
  id: string;
  index: string;
  title: string;
  category: Exclude<TreatmentCategory, 'all'>;
  categoryLabel: string;
  shortDesc: string;
  longDesc: string;
  duration: string;
  highlights: string[];
  featuredImage?: string;
}

export interface Doctor {
  id: string;
  name: string;
  shortName: string;
  credentials: string;
  specialty: string;
  focusShort: string;
  bio: string;
  image: string;
  imagePosition?: string;
  recommendedTreatment: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'spaces' | 'team' | 'patients';
  image: string;
  aspect: 'aspect-[4/3]' | 'aspect-[3/4]' | 'aspect-[16/10]' | 'aspect-square';
  objectPosition?: string;
}

export interface AppointmentRequest {
  id: string;
  fullName: string;
  phone: string;
  treatment: string;
  date: string;
  message: string;
  createdAt: string;
}

export const CLINIC = {
  name: 'Ritam Dental',
  upperName: 'RITAM DENTAL',
  area: 'T. Nagar, Chennai',
  region: 'Tamil Nadu, India',
  fullLocation: 'T. Nagar, Chennai, India',
  phone: '63790 20832',
  phoneHref: 'tel:+916379020832',
  hours: 'Mon – Sat · 9:30 AM – 8:00 PM',
  hoursLong: 'Monday – Saturday, 9:30 AM – 8:00 PM',
  mapsUrl: 'https://maps.google.com/?q=T.+Nagar,+Chennai,+India',
  instagramUrl: 'https://instagram.com',
  copyright: '© 2026 Ritam Dental. All rights reserved.',
} as const;

export const IMAGES = {
  heroWoman: '/src/assets/images/hero_smiling_woman_1797937754034.jpg',
  heroDentistExam: '/src/assets/images/hero_dentist_exam_1797938173087.jpg',
  treatmentSuite: '/src/assets/images/dental_treatment_suite_1797937753906.jpg',
  clinicInterior: '/src/assets/images/hero_clinic_interior_1797937755187.jpg',
  treatmentAligners: '/src/assets/images/treatment_featured_aligners_1797938176710.jpg',
  sterileCraft: '/src/assets/images/clinic_sterile_craft_1797938176881.jpg',
  doctorAnanya: '/src/assets/images/doctor_ananya_1797937755543.jpg',
  doctorVikram: '/src/assets/images/doctor_vikram_1797937755917.jpg',
  doctorMeera: '/src/assets/images/doctor_meera_1797937756685.jpg',
} as const;

export const NAV_LINKS: { route: PageRoute; label: string }[] = [
  { route: 'home', label: 'Home' },
  { route: 'about', label: 'About Us' },
  { route: 'treatments', label: 'Treatments' },
  { route: 'doctors', label: 'Our Doctors' },
  { route: 'gallery', label: 'Gallery' },
  { route: 'contact', label: 'Contact' },
];

export const TREATMENTS: Treatment[] = [
  {
    id: 'dental-braces',
    index: '01',
    title: 'Dental Braces',
    category: 'orthodontics',
    categoryLabel: 'Orthodontics',
    shortDesc: 'Precision ceramic and self-ligating orthodontics for balanced alignment.',
    longDesc:
      'Self-ligating and tooth-coloured ceramic braces designed for predictable alignment and comfortable bite correction.',
    duration: '12 – 18 months plan',
    highlights: ['Self-ligating metal braces', 'Tooth-coloured ceramic brackets', 'Bite alignment review'],
    featuredImage: IMAGES.heroDentistExam,
  },
  {
    id: 'clear-aligners',
    index: '02',
    title: 'Clear Aligners',
    category: 'orthodontics',
    categoryLabel: 'Orthodontics',
    shortDesc: 'Discreet, removable trays crafted from 3D digital scans.',
    longDesc:
      'Virtually invisible, removable orthodontic aligners digitally planned using 3D intraoral scanning.',
    duration: '6 – 14 months plan',
    highlights: ['3D intraoral scan preview', 'Removable invisible trays', 'Scheduled progress checks'],
    featuredImage: IMAGES.treatmentAligners,
  },
  {
    id: 'general-dentistry',
    index: '03',
    title: 'General Dentistry',
    category: 'restorative',
    categoryLabel: 'Preventive & Restorative',
    shortDesc: 'Preventive checkups, gentle cleanings, and restorative care.',
    longDesc:
      'Comprehensive oral examinations, ultrasonic scaling, tooth-coloured fillings, and preventive care for the whole family.',
    duration: '30 – 45 mins',
    highlights: ['Oral checkups & digital X-rays', 'Ultrasonic scaling & polishing', 'Composite fillings'],
    featuredImage: IMAGES.sterileCraft,
  },
  {
    id: 'root-canal',
    index: '04',
    title: 'Root Canal Treatment',
    category: 'restorative',
    categoryLabel: 'Preventive & Restorative',
    shortDesc: 'Comfortable, microscope-assisted therapy to save natural teeth.',
    longDesc:
      'Gentle, single-sitting or precision endodontic therapy using magnification and rotary instruments.',
    duration: '45 – 75 mins',
    highlights: ['Gentle local anaesthesia', 'Rotary endodontic precision', 'Ceramic crown protection'],
    featuredImage: IMAGES.treatmentSuite,
  },
  {
    id: 'teeth-whitening',
    index: '05',
    title: 'Teeth Whitening',
    category: 'cosmetic',
    categoryLabel: 'Cosmetic & Implants',
    shortDesc: 'Enamel-safe brightening for a naturally luminous shade.',
    longDesc:
      'In-clinic and take-home whitening protocols formulated to brighten safely without sensitivity.',
    duration: '45 – 60 mins',
    highlights: ['Enamel-safe gel formulation', 'Desensitising aftercare', 'Natural shade calibration'],
    featuredImage: IMAGES.heroWoman,
  },
  {
    id: 'dental-implants',
    index: '06',
    title: 'Dental Implants',
    category: 'cosmetic',
    categoryLabel: 'Cosmetic & Implants',
    shortDesc: 'Permanent, lifelike tooth replacement with guided placement.',
    longDesc:
      'Biocompatible titanium implants paired with custom ceramic crowns that look and feel natural.',
    duration: 'Guided staged care',
    highlights: ['CBCT-guided placement', 'Biocompatible titanium posts', 'Custom zirconia crowns'],
    featuredImage: IMAGES.treatmentSuite,
  },
  {
    id: 'smile-makeover',
    index: '07',
    title: 'Smile Makeover',
    category: 'cosmetic',
    categoryLabel: 'Cosmetic & Implants',
    shortDesc: 'Bespoke digital smile design harmonised with your facial features.',
    longDesc:
      'Digital smile design combining alignment, whitening, and ceramic artistry for natural harmony.',
    duration: 'Custom consultation',
    highlights: ['Digital facial harmony preview', 'Conservative enamel planning', 'Tailored ceramic artistry'],
    featuredImage: IMAGES.clinicInterior,
  },
  {
    id: 'cosmetic-dentistry',
    index: '08',
    title: 'Cosmetic Dentistry',
    category: 'cosmetic',
    categoryLabel: 'Cosmetic & Implants',
    shortDesc: 'Ultra-thin porcelain veneers and conservative aesthetic bonding.',
    longDesc:
      'Minimally invasive porcelain veneers, composite bonding, and subtle contour refinements.',
    duration: '1 – 2 visits',
    highlights: ['Porcelain laminate veneers', 'Edge & gap bonding', 'Natural gum contouring'],
    featuredImage: IMAGES.treatmentAligners,
  },
];

export const DOCTORS: Doctor[] = [
  {
    id: 'ananya-krishnan',
    name: 'Dr. Ananya Krishnan',
    shortName: 'Dr. Ananya',
    credentials: 'BDS, MDS — Conservative Dentistry & Endodontics',
    specialty: 'MDS, Conservative Dentistry & Endodontics',
    focusShort: 'Microscopic Root Canal & Restorative Care',
    bio: 'Specialises in microscopic root canal therapy, biomimetic restorations, and minimally invasive aesthetic care.',
    image: IMAGES.doctorAnanya,
    imagePosition: 'object-top',
    recommendedTreatment: 'Root Canal Treatment',
  },
  {
    id: 'vikram-sundaram',
    name: 'Dr. Vikram Sundaram',
    shortName: 'Dr. Vikram',
    credentials: 'BDS, MDS — Prosthodontics & Implantology',
    specialty: 'MDS, Prosthodontics & Implantology',
    focusShort: 'Dental Implants & Smile Rehabilitation',
    bio: 'Focuses on guided dental implants, full-mouth rehabilitation, and bespoke ceramic smile makeovers.',
    image: IMAGES.doctorVikram,
    imagePosition: 'object-top',
    recommendedTreatment: 'Dental Implants',
  },
  {
    id: 'meera-natarajan',
    name: 'Dr. Meera Natarajan',
    shortName: 'Dr. Meera',
    credentials: 'BDS, MDS — Orthodontics & Dentofacial Orthopaedics',
    specialty: 'MDS, Orthodontics & Dentofacial Orthopaedics',
    focusShort: 'Clear Aligners & Aesthetic Braces',
    bio: 'Dedicated to clear aligner therapy, ceramic braces, and facial-harmony-led orthodontic planning.',
    image: IMAGES.doctorMeera,
    imagePosition: 'object-top',
    recommendedTreatment: 'Clear Aligners',
  },
  {
    id: 'sneha-devarakonda',
    name: 'Dr. Sneha Devarakonda',
    shortName: 'Dr. Sneha',
    credentials: 'Orthodontist — Ritam Dental',
    specialty: 'Orthodontics',
    focusShort: 'Braces, Aligners & Bite Guidance',
    bio: 'Orthodontist at Ritam Dental focused on tooth alignment, bite and chewing function, children’s teeth eruption assessment, and oral hygiene guidance. 1st Place, 12th STAR Summit 2025 (Saveetha Dental College).',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_2.32.37_PM_7f8c232d.jpeg',
    imagePosition: 'object-top',
    recommendedTreatment: 'Dental Braces',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    index: '01',
    title: 'Personalised Dental Care',
    desc: 'Individualised treatment plans explained clearly, without rushed appointments.',
    icon: 'UserCheck' as const,
  },
  {
    index: '02',
    title: 'Modern Technology',
    desc: 'Digital 3D scanning, low-radiation imaging, and precision rotary endodontics.',
    icon: 'Scan' as const,
  },
  {
    index: '03',
    title: 'Patient Comfort',
    desc: 'Gentle anaesthesia protocols and serene suites designed to put you at ease.',
    icon: 'Sparkles' as const,
  },
  {
    index: '04',
    title: 'Professional Dental Team',
    desc: 'MDS specialists collaborating across orthodontics, implants, and aesthetics.',
    icon: 'Stethoscope' as const,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'reception-lounge',
    title: 'Reception & Welcome Desk',
    subtitle: 'Travertine stone, pale oak, and diffused daylight in T. Nagar.',
    category: 'spaces',
    image: IMAGES.clinicInterior,
    aspect: 'aspect-[4/3]',
    objectPosition: 'object-center',
  },
  {
    id: 'digital-exam',
    title: 'Digital Intraoral Scanning',
    subtitle: 'Gentle, real-time 3D diagnostics for clear consultation planning.',
    category: 'patients',
    image: IMAGES.heroDentistExam,
    aspect: 'aspect-[4/3]',
    objectPosition: 'object-center',
  },
  {
    id: 'primary-suite',
    title: 'Primary Treatment Suite',
    subtitle: 'Ergonomic comfort paired with sunlit frosted glass architecture.',
    category: 'spaces',
    image: IMAGES.treatmentSuite,
    aspect: 'aspect-[4/3]',
    objectPosition: 'object-center',
  },
  {
    id: 'aligner-craft',
    title: 'Clear Aligner Craft',
    subtitle: 'Bespoke removable orthodontic trays on honed travertine.',
    category: 'spaces',
    image: IMAGES.treatmentAligners,
    aspect: 'aspect-[4/3]',
    objectPosition: 'object-center',
  },
  {
    id: 'sterile-prep',
    title: 'Precision Preparation',
    subtitle: 'Class-B sterilised instruments curated before every appointment.',
    category: 'spaces',
    image: IMAGES.sterileCraft,
    aspect: 'aspect-[4/3]',
    objectPosition: 'object-center',
  },
  {
    id: 'patient-smile',
    title: 'Natural Smile Care',
    subtitle: 'Restorative and cosmetic results balanced with facial harmony.',
    category: 'patients',
    image: IMAGES.heroWoman,
    aspect: 'aspect-[3/4]',
    objectPosition: 'object-top',
  },
  {
    id: 'dr-ananya-portrait',
    title: 'Dr. Ananya Krishnan',
    subtitle: 'Conservative Dentistry & Endodontics specialist.',
    category: 'team',
    image: IMAGES.doctorAnanya,
    aspect: 'aspect-[3/4]',
    objectPosition: 'object-top',
  },
  {
    id: 'dr-vikram-portrait',
    title: 'Dr. Vikram Sundaram',
    subtitle: 'Prosthodontics & Implantology specialist.',
    category: 'team',
    image: IMAGES.doctorVikram,
    aspect: 'aspect-[3/4]',
    objectPosition: 'object-top',
  },
  {
    id: 'dr-meera-portrait',
    title: 'Dr. Meera Natarajan',
    subtitle: 'Orthodontics & Dentofacial Orthopaedics specialist.',
    category: 'team',
    image: IMAGES.doctorMeera,
    aspect: 'aspect-[3/4]',
    objectPosition: 'object-top',
  },
];
