export interface PhoneContact {
  label: string;
  display: string;
  href: string;
  whatsappHref: string;
}

export interface ProgramItem {
  id: string;
  title: string;
  category: "Preschool" | "Academy Enrichment" | "Tuition" | "Teacher Training";
  badge: string;
  ageOrLevel: string;
  description: string;
  highlights: string[];
  accent: "yellow" | "sky" | "mint" | "orange" | "pink";
  imageSrc: string;
  imageAlt: string;
}

export interface FacilityItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  observedFeatures: string[];
  accent: "yellow" | "sky" | "mint" | "orange" | "pink";
  imageSrc?: string;
  imageAlt?: string;
  videoSrc?: string;
}

export const SCHOOL_INFO = {
  name: "Mount IQ International Pre-School",
  shortName: "Mount IQ",
  tagline: "Learn · Play · Grow",
  methodology: "Montessori Method of Education",
  sisterAcademy: "Annamalai Academy Classes",
  locationShort: "Selaiyur, Chennai",
  address: {
    line1: "No: 69, Eashwari Nagar Extn,",
    line2: "Selaiyur, Chennai - 600 073,",
    stateCountry: "Tamil Nadu, India",
    full: "No: 69, Eashwari Nagar Extn, Selaiyur, Chennai - 600 073, Tamil Nadu, India",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=No+69+Eashwari+Nagar+Extn+Selaiyur+Chennai+600073",
  mapsEmbedQuery:
    "No+69+Eashwari+Nagar+Extn,+Selaiyur,+Chennai+600073",
  phones: [
    {
      label: "Admissions Desk 1",
      display: "+91 97909 09715",
      href: "tel:+919790909715",
      whatsappHref:
        "https://wa.me/919790909715?text=Hello%20Mount%20IQ%20International%20Pre-School%2C%20I%20would%20like%20to%20enquire%20about%20admissions.",
    },
    {
      label: "Admissions Desk 2",
      display: "+91 98849 22105",
      href: "tel:+919884922105",
      whatsappHref:
        "https://wa.me/919884922105?text=Hello%20Mount%20IQ%20International%20Pre-School%2C%20I%20would%20like%20to%20enquire%20about%20admissions.",
    },
  ] satisfies PhoneContact[],
  email: process.env.NEXT_PUBLIC_SCHOOL_EMAIL || "kasthuriannamalai43631@gmail.com",
  announcement:
    "Admissions Open · Montessori Pre-School & Annamalai Academy Classes in Selaiyur, Chennai · Call +91 97909 09715",
} as const;

export const TRUST_HIGHLIGHTS = [
  {
    title: "Montessori Method of Education",
    detail: "Hands-on sensory & concept-based early learning",
    accent: "yellow" as const,
  },
  {
    title: "CCTV-Monitored Campus",
    detail: "Visible classroom supervision for parent peace of mind",
    accent: "sky" as const,
  },
  {
    title: "Learn · Play · Grow",
    detail: "Joyful theme days, cultural values & creative expression",
    accent: "mint" as const,
  },
  {
    title: "Annamalai Academy Enrichment",
    detail: "Abacus, Phonics, Dance, Music, Yoga & Karate on campus",
    accent: "pink" as const,
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    title: "Hands-On Montessori Discovery",
    description:
      "Children explore shapes, colours, counting beads, and tactile everyday objects at child-sized tables to build real conceptual clarity.",
    accent: "yellow" as const,
  },
  {
    title: "Thematic Colour & Concept Days",
    description:
      "Dedicated celebrations like Shapes Day, Yellow Day, and Green Day connect vocabulary, nutrition, art, and joyful peer interaction.",
    accent: "mint" as const,
  },
  {
    title: "Cultural Roots & Confidence",
    description:
      "Festivals and national days — including Onam, Janmashtami, Independence Day, and Gandhi Jayanthi — nurture respect, teamwork, and stage confidence.",
    accent: "orange" as const,
  },
  {
    title: "Holistic Skill & Talent Pathways",
    description:
      "Alongside foundational preschool learning, Annamalai Academy Classes cultivate music, dance, yoga, chess, abacus, languages, and karate.",
    accent: "sky" as const,
  },
];

export const WHY_CHOOSE_US = [
  {
    title: "Personalised Teacher Care",
    description:
      "Warm, attentive educators guide children side-by-side through tactile activities, crafts, and celebrations.",
    accent: "pink" as const,
  },
  {
    title: "Safe & Bright Learning Rooms",
    description:
      "CCTV-equipped classrooms with child-height furniture, wall-mounted learning charts, and colourful decals.",
    accent: "sky" as const,
  },
  {
    title: "Celebration of Every Milestone",
    description:
      "Annual celebrations recognize children with certificates, medals, and prizes that build lasting self-belief.",
    accent: "yellow" as const,
  },
  {
    title: "All-in-One Selaiyur Campus",
    description:
      "Montessori Pre-School, LKG–12th tuition, extra-curricular academy, and certified teacher training in one convenient Selaiyur neighbourhood.",
    accent: "mint" as const,
  },
];

export const PROGRAMS: ProgramItem[] = [
  {
    id: "montessori-preschool",
    title: "Mount IQ Montessori Pre-School",
    category: "Preschool",
    badge: "Montessori Method",
    ageOrLevel: "Play Group (2–3 yrs) · Nursery (3–4 yrs) · LKG (4–5 yrs) · UKG (5–6 yrs)",
    description:
      "Our core early-childhood Montessori programme blends tactile learning materials, phonics readiness, Tamil & English familiarity, number & shape discovery, and joyful theme celebrations.",
    highlights: [
      "Montessori Method of Education",
      "Hands-on shape, colour & counting exploration",
      "Phonics, reading & writing readiness",
      "Cultural celebrations & creative craft days",
    ],
    accent: "yellow",
    imageSrc: "/images/hero/mount-iq-shapes-day-hero.jpeg",
    imageAlt:
      "Teacher guiding two uniformed Mount IQ Pre-School students with abacus and shape learning objects on Shapes Day",
  },
  {
    id: "academy-languages-maths",
    title: "Annamalai Academy · Languages & Mental Maths",
    category: "Academy Enrichment",
    badge: "Skill Enrichment",
    ageOrLevel: "Verified Academy Classes",
    description:
      "Structured skill-building classes offered at the Selaiyur campus to strengthen foundational literacy, bilingual fluency, calculation speed, and logical reasoning.",
    highlights: [
      "Abacus & Vedic Maths",
      "Phonics & Handwriting",
      "Spoken English, Tamil & English, Reading & Writing",
      "Hindi (School, Hindi Sabha Exam, Spoken Hindi) & Chess",
    ],
    accent: "sky",
    imageSrc: "/images/school/annamalai-academy-classes-flyer.jpeg",
    imageAlt:
      "Official Mount IQ International Pre-School and Annamalai Academy Classes programme flyer",
  },
  {
    id: "academy-arts-wellness",
    title: "Arts, Music, Dance, Yoga & Karate",
    category: "Academy Enrichment",
    badge: "Creative & Active",
    ageOrLevel: "Co-Curricular Enrichment",
    description:
      "Expressive arts and physical discipline programmes that nurture rhythm, posture, focus, and stage confidence alongside academics.",
    highlights: [
      "Drawing, Vocal & Thevaram",
      "Western Dance & Classical Dance",
      "Instrumental Music (Keyboard)",
      "Yoga & Open-Terrace Karate Training",
    ],
    accent: "mint",
    imageSrc: "/images/events/drawing-first-prize-winners.jpeg",
    imageAlt:
      "Students holding Drawing 1st Prize trophies, medals, and achievement certificates with teachers",
  },
  {
    id: "subject-tuition",
    title: "Subject Tuition (LKG to 12th)",
    category: "Tuition",
    badge: "Academic Support",
    ageOrLevel: "LKG to 12th Standard",
    description:
      "School syllabus academic guidance with individual subject options available, helping young learners transition smoothly from Kindergarten into primary and higher grades.",
    highlights: [
      "LKG to 12th grade coverage",
      "School syllabus alignment",
      "Individual subject support available",
      "Focused attention in small batches",
    ],
    accent: "orange",
    imageSrc: "/images/classrooms/colour-cup-sorting-table.jpeg",
    imageAlt:
      "Three young learners engaged in a colourful sorting and focus activity at a classroom table",
  },
  {
    id: "teacher-training",
    title: "Teacher Training Courses",
    category: "Teacher Training",
    badge: "Educator Certification",
    ageOrLevel: "Aspiring & Practicing Educators",
    description:
      "Career-focused educator training courses conducted under Mount IQ International Pre-School & Annamalai Academy Classes in four high-demand specialisations.",
    highlights: [
      "Montessori Teacher Training",
      "Abacus Teacher Training",
      "Vedic Maths Teacher Training",
      "Phonics Teacher Training",
    ],
    accent: "pink",
    imageSrc: "/images/events/first-year-annual-celebration-awards.jpeg",
    imageAlt:
      "Teachers and students celebrating the 1st Year Annual Celebration with certificates and awards",
  },
];

export const ACADEMY_CLASS_TAGS = [
  "Abacus",
  "Vedic Maths",
  "Phonics",
  "Spoken English",
  "Chess",
  "Handwriting",
  "Hindi - School",
  "Hindi Sabha Exam",
  "Spoken Hindi",
  "School Syllabus",
  "Drawing",
  "Vocal",
  "Thevaram",
  "Western Dance",
  "Classical Dance",
  "Instrumental",
  "Tamil & English",
  "Reading & Writing",
  "Yoga",
  "Karate",
  "Silambam",
];

export interface SpecialBatchItem {
  id: string;
  title: string;
  categoryBadge: string;
  audience: string;
  description: string;
  highlights: string[];
  accent: "yellow" | "sky" | "mint" | "orange" | "pink";
}

export const ANNAMALAI_POSTER_MEDIA = {
  src: "/images/school/annamalai-academy-martial-arts-tuition-poster.jpg",
  alt: "Mount IQ International Pre School and Annamalai Academy — Karate, Silambam, Yoga (Separate Batches for Kids & Adults) and Early Morning Subject Tuition (5th to 12th Standard, All & Individual Subjects) in Selaiyur, Chennai",
  width: 1080,
  height: 1126,
} as const;

export const ADMISSIONS_OPEN_POSTER = {
  src: "/images/school/mount-iq-admissions-open-poster.jpg",
  alt: "Mount IQ International Pre School Admissions Open for Play Group, Nursery, LKG, UKG, and Day Care with School Bus Transport Available in Selaiyur",
  width: 785,
  height: 1170,
} as const;

export const EARLY_YEARS_STREAMS = [
  {
    name: "Play Group",
    age: "2 to 3 years",
    detail: "Gentle sensory play, social bonding & joyful first steps",
    accent: "yellow" as const,
  },
  {
    name: "Nursery",
    age: "3 to 4 years",
    detail: "Phonics readiness, colours, shapes & hands-on Montessori",
    accent: "pink" as const,
  },
  {
    name: "LKG",
    age: "4 to 5 years",
    detail: "Early literacy, numeracy, Tamil & English foundations",
    accent: "sky" as const,
  },
  {
    name: "UKG",
    age: "5 to 6 years",
    detail: "Primary-school readiness, reading fluency & creative projects",
    accent: "mint" as const,
  },
  {
    name: "Day Care",
    age: "Mon–Sat · 9 AM – 7 PM",
    detail: "Flexible drop-off & pick-up timings in a safe, caring space",
    accent: "orange" as const,
  },
];

export const DAY_CARE_INFO = {
  title: "Safe & Nurturing Day Care",
  operatingDays: "Monday to Saturday",
  operatingHours: "9:00 AM to 7:00 PM",
  badge: "Flexible Timing Available!",
  description:
    "Parents can choose their preferred drop-off and pick-up timings within the 9 AM to 7 PM operating window, based on their convenience.",
} as const;

export const TRANSPORT_INFO = {
  title: "School Transportation Available",
  subtitle: "School bus facility available for families in and around Selaiyur",
  description:
    "Safe, convenient school bus facility is available. Contact the school for route and availability information.",
} as const;

export const LEARNING_METHODOLOGY_PILLARS = [
  {
    title: "Montessori Method of Education",
    description:
      "Hands-on, child-paced tactile exploration that builds real conceptual clarity and independence.",
    accent: "yellow" as const,
  },
  {
    title: "Activity-Based Learning",
    description:
      "Interactive sorting, counting, rhymes, and concept days that turn every lesson into joyful discovery.",
    accent: "sky" as const,
  },
  {
    title: "Creative Activities",
    description:
      "Drawing, craft, handprint painting, music, and theme-day dress-up that spark imagination.",
    accent: "pink" as const,
  },
  {
    title: "Fun-Filled Environment",
    description:
      "Bright, CCTV-monitored classrooms, indoor play rockers, and caring teachers who make every day welcoming.",
    accent: "orange" as const,
  },
  {
    title: "Holistic Development",
    description:
      "Balanced physical, emotional, cultural, and social growth — from Yoga and Karate to festivals and awards.",
    accent: "mint" as const,
  },
];

export const SPECIAL_ACADEMY_BATCHES: SpecialBatchItem[] = [
  {
    id: "karate-batch",
    title: "Karate",
    categoryBadge: "Martial Arts · Karate",
    audience: "Separate Batches for Kids & Adults",
    description:
      "Structured Karate training focusing on self-defence, discipline, agility, and confidence in separate age-appropriate batches for kids and adults.",
    highlights: [
      "Separate batches for Kids & Adults",
      "Self-defence, balance & focus",
      "Spacious open-terrace training",
    ],
    accent: "sky",
  },
  {
    id: "silambam-batch",
    title: "Silambam",
    categoryBadge: "Traditional Martial Art · Silambam",
    audience: "Separate Batches for Kids & Adults",
    description:
      "Traditional Tamil martial art training that builds footwork, wrist flexibility, stamina, and cultural pride with dedicated batches for kids and adults.",
    highlights: [
      "Separate batches for Kids & Adults",
      "Traditional staff techniques & footwork",
      "Improves stamina, posture & reflexes",
    ],
    accent: "yellow",
  },
  {
    id: "yoga-batch",
    title: "Yoga",
    categoryBadge: "Mind & Wellness · Yoga",
    audience: "Separate Batches for Kids & Adults",
    description:
      "Guided Yoga sessions promoting flexibility, breath control, concentration, and holistic well-being in separate batches for children and adults.",
    highlights: [
      "Separate batches for Kids & Adults",
      "Asanas, breathing & mindfulness",
      "Supports strength & calm focus",
    ],
    accent: "mint",
  },
  {
    id: "early-morning-tuition",
    title: "Early Morning Subject Tuition",
    categoryBadge: "Academic Tuition · 5th to 12th Std",
    audience: "5th to 12th Standard · All & Individual Subjects",
    description:
      "Dedicated early morning academic coaching for 5th to 12th Standard students, with both all-subjects packages and individual subject support available.",
    highlights: [
      "5th to 12th Standard school syllabus",
      "All Subjects & Individual Subject available",
      "Focused early morning batches",
    ],
    accent: "orange",
  },
];

export const FACILITIES: FacilityItem[] = [
  {
    id: "montessori-classrooms",
    title: "CCTV-Monitored Montessori Classrooms",
    subtitle: "Safe, cheerful indoor learning rooms",
    description:
      "Bright pink-and-pastel classrooms fitted with visible CCTV surveillance, wall-mounted TV display, alphabet & number charts, treehouse height chart, and nature wall decals.",
    observedFeatures: [
      "Visible indoor CCTV camera monitoring",
      "Wall-mounted visual display TV",
      "Alphabet (A–Z) & number wall charts",
      "Treehouse growth height chart & butterfly wall art",
    ],
    accent: "sky",
    imageSrc: "/images/facilities/cctv-monitored-onam-classroom.jpeg",
    imageAlt:
      "Classroom interior during Onam celebration showing CCTV camera, height chart, and welcoming decor",
  },
  {
    id: "child-safe-furniture",
    title: "Child-Sized Furniture & Indoor Play Rockers",
    subtitle: "Ergonomic seating & toddler play equipment",
    description:
      "Low red activity tables, child-sized yellow and green chairs, and sturdy yellow ride-on rockers designed specifically for preschool posture and safe indoor play.",
    observedFeatures: [
      "Child-height tables and colourful chairs",
      "Yellow indoor toddler ride-on rockers",
      "Clean tiled flooring for floor circle activities",
      "Rounded edges for little explorers",
    ],
    accent: "yellow",
    imageSrc: "/images/facilities/yellow-day-child-sized-chairs.jpeg",
    imageAlt:
      "Children seated on child-sized yellow chairs beside yellow indoor ride-on rockers during Yellow Day",
  },
  {
    id: "sensory-activity-corner",
    title: "Sensory & Tactile Learning Stations",
    subtitle: "Hands-on Montessori materials",
    description:
      "Dedicated setup for abacus counting, colour-cup sorting, shape-matching cutouts, and handmade craft projects that build fine motor skills and focus.",
    observedFeatures: [
      "Abacus & everyday geometric shape kits",
      "Colour sorting cups & fine-motor trays",
      "Thematic craft & chart-making stations",
      "Small-group guided table sessions",
    ],
    accent: "orange",
    imageSrc: "/images/classrooms/colour-cup-sorting-table.jpeg",
    imageAlt:
      "Children practicing colour and cup sorting at a red classroom table",
  },
  {
    id: "music-instrumental-room",
    title: "Instrumental & Music Practice Corner",
    subtitle: "Keyboard & melody training",
    description:
      "Dedicated music practice setup with an electronic keyboard, sheet-music stand, and wooden bench for focused individual and guided instrumental sessions.",
    observedFeatures: [
      "Electronic keyboard & sheet stand",
      "Quiet indoor practice setup",
      "Guided melody & rhythm lessons",
      "Part of Annamalai Academy music stream",
    ],
    accent: "pink",
    videoSrc: "/videos/activities/keyboard-music-practice.mp4",
  },
  {
    id: "terrace-activity-space",
    title: "Open-Air Terrace Martial Arts & Movement Space",
    subtitle: "Spacious open terrace for active training",
    description:
      "Clean, walled open-air terrace floor used for group Karate training, warm-ups, coordination drills, and active physical movement.",
    observedFeatures: [
      "Spacious tiled open-air terrace",
      "Protected perimeter walls",
      "Group Karate & fitness sessions",
      "Fresh-air morning and evening activity zone",
    ],
    accent: "mint",
    videoSrc: "/videos/activities/open-terrace-karate-training.mp4",
  },
  {
    id: "awards-celebration-hall",
    title: "Celebration Backdrop & Trophy Showcase",
    subtitle: "Stage & recognition area",
    description:
      "Dedicated celebration area for festival gatherings, fancy dress, cultural events, and the annual prize distribution ceremony showcasing student trophies and certificates.",
    observedFeatures: [
      "Annual prize & certificate distribution space",
      "Festival & theme-day stage backdrop",
      "Displayed student trophies and awards",
      "Warm community gathering space for families",
    ],
    accent: "yellow",
    imageSrc: "/images/events/first-year-annual-celebration-awards.jpeg",
    imageAlt:
      "1st Year Annual Celebration stage with students holding trophies, medals, and certificates",
  },
];

export const ADMISSION_STEPS = [
  {
    step: "01",
    title: "Submit Enquiry",
    description:
      "Fill in the admission enquiry form on this page, or call / WhatsApp our Selaiyur admissions desk directly.",
  },
  {
    step: "02",
    title: "Campus Visit & Interaction",
    description:
      "Visit No: 69, Eashwari Nagar Extn, Selaiyur with your child to tour our Montessori classrooms and meet our teachers.",
  },
  {
    step: "03",
    title: "Program Counselling",
    description:
      "We help select the right Montessori Pre-School batch or Annamalai Academy enrichment classes suited to your child.",
  },
  {
    step: "04",
    title: "Enrolment & Welcome",
    description:
      "Complete registration documentation at the school office and welcome your little learner to Mount IQ!",
  },
];

export const PARENT_REFLECTIONS = [
  {
    highlight: "Joyful Concept Learning",
    quote:
      "Watching children learn shapes, colours, and fruits through interactive Theme Days like Shapes Day, Yellow Day, and Green Day makes every week exciting and memorable.",
    context: "Montessori Theme Days · Selaiyur Campus",
    accent: "yellow" as const,
  },
  {
    highlight: "Safety & Warm Teacher Care",
    quote:
      "CCTV-monitored classrooms, child-sized furniture, and caring educators who sit alongside little learners create a welcoming second home for young children.",
    context: "Safe Classroom Environment",
    accent: "sky" as const,
  },
  {
    highlight: "Cultural Values & Confidence",
    quote:
      "From Onam pookalam and Janmashtami to Independence Day and the 1st Year Celebration awards, children build confidence, gratitude, and stage readiness early.",
    context: "Festivals & Annual Awards",
    accent: "pink" as const,
  },
];
