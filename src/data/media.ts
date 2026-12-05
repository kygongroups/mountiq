export type ActivityCategory =
  | "All"
  | "Classroom & Learning"
  | "Kids Activities"
  | "Celebrations & Events"
  | "Facilities";

export interface GalleryMediaItem {
  id: string;
  src: string;
  title: string;
  caption: string;
  alt: string;
  category: Exclude<ActivityCategory, "All">;
  aspect: "square" | "landscape" | "portrait";
  width: number;
  height: number;
}

export interface VideoMediaItem {
  id: string;
  src: string;
  title: string;
  category: string;
  orientation: "portrait" | "landscape";
  duration: string;
  description: string;
  posterImage?: string;
}

export const TIMETABLE_MEDIA = {
  src: "/images/timetable/mount-iq-daily-class-schedule-2026-2027.jpeg",
  downloadFilename: "Mount-IQ-Daily-Class-Schedule-2026-2027.jpeg",
  title: "Mount IQ International Pre-School — Class Schedule (2026–2027)",
  alt: "Official Mount IQ International Pre-School Selaiyur Academic Year 2026 to 2027 Class Schedule from 9:30 am to 1:00 pm",
  width: 1024,
  height: 1280,
} as const;

export const AGE_CRITERIA_MEDIA = {
  src: "/images/school/mount-iq-age-criteria-admissions-2026-2027.jpeg",
  title: "Age Criteria & Admissions Open (2026–2027)",
  alt: "Mount IQ International Pre-School Age Criteria 2026–2027 for Play Group (2–3 years), Nursery (3–4 years), LKG (4–5 years), and UKG (5–6 years)",
  width: 1122,
  height: 1402,
} as const;

/**
 * Unique, deduplicated photographs organized into semantic folders under /public/images/.
 * Timetable and Age Criteria posters live in their dedicated sections.
 * No duplicate photograph appears twice in GALLERY_IMAGES.
 */
export const GALLERY_IMAGES: GalleryMediaItem[] = [
  {
    id: "shapes-day-table",
    src: "/images/hero/mount-iq-shapes-day-hero.jpeg",
    title: "Shapes Day Tactile Learning",
    caption:
      "Educator guiding uniformed students with abacus and everyday geometric objects around the Mount IQ Selaiyur emblem.",
    alt: "Teacher and two uniformed students exploring everyday shapes and abacus on Shapes Day",
    category: "Classroom & Learning",
    aspect: "square",
    width: 1530,
    height: 1530,
  },
  {
    id: "shapes-man-craft",
    src: "/images/classrooms/shapes-man-craft-students.jpeg",
    title: "Shapes Man Craft Showcase",
    caption:
      "Young learners proudly presenting their handmade Shapes Man worksheets in front of the classroom Shapes Day board.",
    alt: "Two preschoolers holding handmade Shapes Man activity sheets on Shapes Day",
    category: "Classroom & Learning",
    aspect: "square",
    width: 1530,
    height: 1530,
  },
  {
    id: "colour-cup-sorting",
    src: "/images/classrooms/colour-cup-sorting-table.jpeg",
    title: "Colour & Cup Sorting Activity",
    caption:
      "Focused fine-motor and colour recognition session with pastel cups at the child-sized classroom table.",
    alt: "Three children engaging in a colourful cup-sorting activity at a red classroom table",
    category: "Classroom & Learning",
    aspect: "square",
    width: 1530,
    height: 1530,
  },
  {
    id: "yellow-day-celebration",
    src: "/images/facilities/yellow-day-child-sized-chairs.jpeg",
    title: "Yellow Day & Indoor Play Chairs",
    caption:
      "Children dressed in sunny yellow seated on child-sized chairs beside indoor ride-on rockers under handmade alphabet bunting.",
    alt: "Three children in yellow outfits celebrating Yellow Day in a decorated Montessori classroom",
    category: "Facilities",
    aspect: "square",
    width: 1530,
    height: 1530,
  },
  {
    id: "cctv-onam-classroom",
    src: "/images/facilities/cctv-monitored-onam-classroom.jpeg",
    title: "CCTV-Monitored Montessori Classroom",
    caption:
      "Teacher and children in traditional festive attire gathered around a floral pookalam in our bright, CCTV-monitored classroom.",
    alt: "Teacher and five students celebrating Onam around a floral pookalam inside Mount IQ classroom with visible CCTV",
    category: "Facilities",
    aspect: "portrait",
    width: 1362,
    height: 1489,
  },
  {
    id: "green-day-costumes",
    src: "/images/activities/green-day-fruit-veggie-costumes.jpeg",
    title: "Green Day Fruit & Veggie Parade",
    caption:
      "Teacher and students dressed in handmade green vegetable and fruit costumes celebrating healthy eating and nature.",
    alt: "Teacher and four students wearing creative green vegetable and fruit costumes on Green Day",
    category: "Kids Activities",
    aspect: "square",
    width: 1280,
    height: 1280,
  },
  {
    id: "independence-day-handprint",
    src: "/images/activities/independence-day-handprint-craft.jpeg",
    title: "Tricolour Handprint Craft",
    caption:
      "Creative Independence Day painting activity showcasing children's saffron and green handprint art.",
    alt: "Three students displaying a handmade tricolour handprint painting on Independence Day",
    category: "Kids Activities",
    aspect: "square",
    width: 1530,
    height: 1530,
  },
  {
    id: "onam-flower-prep",
    src: "/images/activities/onam-marigold-petal-sorting.jpeg",
    title: "Hands-On Marigold Petal Sorting",
    caption:
      "Little hands sorting fresh yellow marigold petals together before creating the classroom floral pookalam.",
    alt: "Three children seated on the classroom floor sorting fresh yellow flowers for Onam",
    category: "Kids Activities",
    aspect: "portrait",
    width: 906,
    height: 1599,
  },
  {
    id: "childrens-day-group",
    src: "/images/celebrations/childrens-day-group-celebration.jpeg",
    title: "Happy Children's Day Celebration",
    caption:
      "Teachers and students gathered joyfully for Children's Day under the Mount IQ International Pre-School & Annamalai Academy banner.",
    alt: "Group photo of Mount IQ students and teachers celebrating Happy Children's Day",
    category: "Celebrations & Events",
    aspect: "landscape",
    width: 1125,
    height: 674,
  },
  {
    id: "onam-floral-carpet",
    src: "/images/school/mount-iq-onam-welcome-banner.jpeg",
    title: "Onam Festive Gathering",
    caption:
      "Students standing proudly beside the brass nilavilakku and floral rangoli beneath the Mount IQ & Annamalai Academy banner.",
    alt: "Four children in traditional Onam attire standing next to a floral pookalam",
    category: "Celebrations & Events",
    aspect: "square",
    width: 1530,
    height: 1530,
  },
  {
    id: "janmashtami-celebration",
    src: "/images/celebrations/janmashtami-krishna-radha-dressup.jpeg",
    title: "Janmashtami Festive Dress-Up",
    caption:
      "Joyful Janmashtami celebration with children dressed as Krishna and Radha against a handcrafted classroom backdrop.",
    alt: "Three young children in traditional Krishna and Radha attire celebrating Janmashtami",
    category: "Celebrations & Events",
    aspect: "square",
    width: 1530,
    height: 1530,
  },
  {
    id: "independence-day-group",
    src: "/images/celebrations/independence-day-visors-balloons.jpeg",
    title: "Independence Day Celebration",
    caption:
      "Students wearing tricolour visors and flag badges beneath handmade national craft art and the Mount IQ Selaiyur crest.",
    alt: "Four children celebrating Independence Day with tricolour visors and balloons",
    category: "Celebrations & Events",
    aspect: "square",
    width: 1530,
    height: 1530,
  },
  {
    id: "gandhi-jayanthi-charkha",
    src: "/images/celebrations/gandhi-jayanthi-charkha-tribute.jpeg",
    title: "Gandhi Jayanthi Tribute & Charkha Model",
    caption:
      "Uniformed students learning about peace, truth, and self-reliance with a handmade spinning wheel model.",
    alt: "Two uniformed Mount IQ students seated in front of a handmade charkha model for Gandhi Jayanthi",
    category: "Celebrations & Events",
    aspect: "square",
    width: 1530,
    height: 1530,
  },
  {
    id: "first-year-awards-group",
    src: "/images/events/first-year-annual-celebration-awards.jpeg",
    title: "1st Year Annual Celebration & Prize Distribution",
    caption:
      "Mount IQ International Pre-School & Annamalai Academy students and teachers celebrating achievements with medals, trophies, and certificates.",
    alt: "Large group of students and teachers holding certificates, medals, and trophies at the 1st Year Celebration",
    category: "Celebrations & Events",
    aspect: "landscape",
    width: 1600,
    height: 900,
  },
  {
    id: "first-year-drawing-winners",
    src: "/images/events/drawing-first-prize-winners.jpeg",
    title: "Drawing & Academy Achievers",
    caption:
      "Young artists beaming with their 1st Prize Drawing trophy, medals, and Annamalai Extra Curricular Centre certificates.",
    alt: "Students and teachers displaying Drawing 1st Prize trophies and certificates",
    category: "Celebrations & Events",
    aspect: "landscape",
    width: 1600,
    height: 900,
  },
];

/**
 * All 12 unique, deduplicated videos from the school's media library.
 */
export const VIDEO_SHOWCASE: VideoMediaItem[] = [
  {
    id: "birds-nature-learning",
    src: "/videos/school-videos/birds-nature-classroom-session.mp4",
    title: "Birds & Nature Interactive Learning",
    category: "Classroom Learning",
    orientation: "portrait",
    duration: "0:14",
    description:
      "A student dressed in bird wings and an educator guiding a toddler to identify Crow, Owl, Sparrow, and Woodpecker on the classroom board.",
  },
  {
    id: "montessori-bead-sorting",
    src: "/videos/activities/montessori-bead-sorting-craft.mp4",
    title: "Montessori Fine-Motor & Sorting Play",
    category: "Montessori Activity",
    orientation: "portrait",
    duration: "0:55",
    description:
      "Little learners practicing bead sorting in bowls, popsicle-stick fish craft, and spiral ball-drop play at the red activity table.",
  },
  {
    id: "indoor-play-zone-slide",
    src: "/videos/school-videos/indoor-play-zone-slide-rockers.mp4",
    title: "Indoor Play Zone, Slide & Rockers",
    category: "Play & Motor Skills",
    orientation: "portrait",
    duration: "0:24",
    description:
      "Children enjoying the indoor slide, colourful ride-on rockers, and mini tricycles on the cushioned play mat.",
  },
  {
    id: "preschool-crayon-tracing",
    src: "/videos/activities/preschool-crayon-circle-tracing.mp4",
    title: "Preschool Crayon & Circle Tracing",
    category: "Early Writing & Art",
    orientation: "portrait",
    duration: "0:27",
    description:
      "Uniformed preschoolers practicing crayon grip and circle colouring at the child-sized red classroom table.",
  },
  {
    id: "toddler-ride-on-ball-play",
    src: "/videos/school-videos/toddler-ride-on-ball-play.mp4",
    title: "Toddler Ride-On & Ball Play Fun",
    category: "Play & Recreation",
    orientation: "portrait",
    duration: "0:37",
    description:
      "Happy preschoolers riding yellow rockers, tricycles, and sharing ball play in our safe indoor play area.",
  },
  {
    id: "art-craft-classroom",
    src: "/videos/activities/art-and-craft-classroom-session.mp4",
    title: "Art & Craft Classroom Session",
    category: "Creative Arts",
    orientation: "portrait",
    duration: "0:15",
    description:
      "A lively classroom art session with children sketching on yellow chart sheets at curved activity tables with teacher guidance.",
  },
  {
    id: "drawing-colouring-class",
    src: "/videos/activities/drawing-and-colouring-class.mp4",
    title: "Drawing & Colouring Class",
    category: "Annamalai Academy · Drawing",
    orientation: "portrait",
    duration: "0:11",
    description:
      "Students concentrating on vibrant drawings with crayons and colour pencils at classroom desks.",
  },
  {
    id: "guided-sketching-poster",
    src: "/videos/activities/guided-sketching-poster-art.mp4",
    title: "Guided Sketching & Poster Art",
    category: "Annamalai Academy · Drawing",
    orientation: "landscape",
    duration: "0:31",
    description:
      "Young artists sketching sun and scenery posters together around the pink curved activity table.",
  },
  {
    id: "creative-drawing-workshop",
    src: "/videos/activities/creative-drawing-workshop.mp4",
    title: "Creative Drawing Workshop",
    category: "Annamalai Academy · Drawing",
    orientation: "landscape",
    duration: "0:29",
    description:
      "Close-up look at students outlining and colouring imaginative scenes during a structured drawing workshop.",
  },
  {
    id: "green-day-tour",
    src: "/videos/events/green-day-classroom-tour.mp4",
    title: "Green Day Classroom Walkthrough",
    category: "Montessori Theme Day",
    orientation: "portrait",
    duration: "0:19",
    description:
      "Step inside our Green Day classroom decorated with handmade vegetable & fruit cutouts, child-sized green chairs, and the Mount IQ Selaiyur emblem.",
    posterImage: "/images/activities/green-day-fruit-veggie-costumes.jpeg",
  },
  {
    id: "keyboard-music-class",
    src: "/videos/activities/keyboard-music-practice.mp4",
    title: "Instrumental Keyboard Practice",
    category: "Annamalai Academy · Music",
    orientation: "landscape",
    duration: "0:16",
    description:
      "A student practicing sheet music and melody skills on the electronic keyboard inside our dedicated music corner.",
  },
  {
    id: "terrace-karate-class",
    src: "/videos/activities/open-terrace-karate-training.mp4",
    title: "Open-Terrace Karate & Discipline Class",
    category: "Annamalai Academy · Fitness",
    orientation: "portrait",
    duration: "0:55",
    description:
      "Instructor leading children through coordinated blocks, punches, and martial arts stances on our spacious open-air terrace.",
  },
];
