export type ActivityCategory =
  | "All"
  | "Classroom & Sensory"
  | "Theme Days"
  | "Cultural Celebrations"
  | "Events & Awards";

export interface GalleryMediaItem {
  id: string;
  src: string;
  title: string;
  caption: string;
  alt: string;
  category: Exclude<ActivityCategory, "All">;
  aspect: "square" | "landscape" | "portrait";
}

export interface VideoMediaItem {
  id: string;
  src: string;
  title: string;
  category: string;
  orientation: "portrait" | "landscape";
  durationHint: string;
  description: string;
  posterImage?: string;
}

/**
 * Curated unique photographs from the school's original media folder.
 * Exact duplicates and phone-UI screenshots of clean originals are excluded
 * from gallery display while original files remain untouched in the root.
 */
export const GALLERY_IMAGES: GalleryMediaItem[] = [
  {
    id: "shapes-day-table",
    src: "/media/WhatsApp Image 2026-12-04 at 11.02.50 AM.jpeg",
    title: "Shapes Day Tactile Learning",
    caption:
      "Educator guiding students with abacus and everyday geometric objects around the Mount IQ Selaiyur emblem.",
    alt: "Teacher and two uniformed students exploring everyday shapes and abacus on Shapes Day",
    category: "Classroom & Sensory",
    aspect: "square",
  },
  {
    id: "shapes-man-craft",
    src: "/media/WhatsApp Image 2026-12-04 at 11.02.49 AM.jpeg",
    title: "Shapes Man Craft Showcase",
    caption:
      "Young learners proudly presenting their handmade Shapes Man worksheets in front of the classroom Shapes Day board.",
    alt: "Two preschoolers holding handmade Shapes Man activity sheets on Shapes Day",
    category: "Classroom & Sensory",
    aspect: "square",
  },
  {
    id: "colour-cup-sorting",
    src: "/media/WhatsApp Image 2026-12-04 at 11.02.52 AM (2).jpeg",
    title: "Colour & Cup Sorting Activity",
    caption:
      "Focused fine-motor and colour recognition session with pastel cups at the child-sized classroom table.",
    alt: "Three children engaging in a colourful cup-sorting activity at a red classroom table",
    category: "Classroom & Sensory",
    aspect: "square",
  },
  {
    id: "yellow-day-celebration",
    src: "/media/WhatsApp Image 2026-12-04 at 11.02.53 AM.jpeg",
    title: "Yellow Day Celebration",
    caption:
      "Children dressed in sunny yellow seated beside indoor ride-on rockers under handmade alphabet bunting.",
    alt: "Three children in yellow outfits celebrating Yellow Day in a decorated Montessori classroom",
    category: "Theme Days",
    aspect: "square",
  },
  {
    id: "green-day-costumes",
    src: "/media/WhatsApp Image 2026-12-04 at 11.06.05 AM.jpeg",
    title: "Green Day Fruit & Veggie Parade",
    caption:
      "Teacher and students dressed in handmade green vegetable and fruit costumes celebrating healthy eating and nature.",
    alt: "Teacher and four students wearing creative green vegetable and fruit costumes on Green Day",
    category: "Theme Days",
    aspect: "square",
  },
  {
    id: "onam-teacher-students",
    src: "/media/WhatsApp Image 2026-12-04 at 11.02.51 AM.jpeg",
    title: "Onam Pookalam & Lamp Lighting",
    caption:
      "Teacher and children in traditional festive attire gathered around a vibrant floral pookalam in our CCTV-monitored classroom.",
    alt: "Teacher and five students celebrating Onam around a floral pookalam inside Mount IQ classroom",
    category: "Cultural Celebrations",
    aspect: "square",
  },
  {
    id: "onam-floral-carpet",
    src: "/media/WhatsApp Image 2026-12-04 at 11.02.51 AM (1).jpeg",
    title: "Onam Festive Gathering",
    caption:
      "Students standing proudly beside the brass nilavilakku and floral rangoli beneath the Mount IQ & Annamalai Academy banner.",
    alt: "Four children in traditional Onam attire standing next to a floral pookalam",
    category: "Cultural Celebrations",
    aspect: "square",
  },
  {
    id: "onam-flower-prep",
    src: "/media/WhatsApp Image 2026-12-04 at 11.02.51 AM (2).jpeg",
    title: "Hands-On Flower Garland & Petal Prep",
    caption:
      "Little hands sorting fresh yellow marigold petals together before creating the classroom floral pookalam.",
    alt: "Three children seated on the classroom floor sorting fresh yellow flowers for Onam",
    category: "Cultural Celebrations",
    aspect: "portrait",
  },
  {
    id: "janmashtami-celebration",
    src: "/media/WhatsApp Image 2026-12-04 at 11.02.48 AM (1).jpeg",
    title: "Janmashtami Festive Dress-Up",
    caption:
      "Joyful Janmashtami celebration with children dressed as Krishna and Radha against a handcrafted classroom backdrop.",
    alt: "Three young children in traditional Krishna and Radha attire celebrating Janmashtami",
    category: "Cultural Celebrations",
    aspect: "square",
  },
  {
    id: "independence-day-group",
    src: "/media/WhatsApp Image 2026-12-04 at 11.02.52 AM (1).jpeg",
    title: "Independence Day Celebration",
    caption:
      "Students wearing tricolour visors and flag badges beneath handmade national craft art and the Mount IQ Selaiyur crest.",
    alt: "Four children celebrating Independence Day with tricolour visors and balloons",
    category: "Cultural Celebrations",
    aspect: "square",
  },
  {
    id: "independence-day-handprint",
    src: "/media/WhatsApp Image 2026-12-04 at 11.02.52 AM.jpeg",
    title: "Tricolour Handprint Craft",
    caption:
      "Creative Independence Day painting activity showcasing children's saffron and green handprint art.",
    alt: "Three students displaying a handmade tricolour handprint painting on Independence Day",
    category: "Theme Days",
    aspect: "square",
  },
  {
    id: "gandhi-jayanthi-charkha",
    src: "/media/WhatsApp Image 2026-12-04 at 11.02.48 AM.jpeg",
    title: "Gandhi Jayanthi Tribute & Charkha Model",
    caption:
      "Uniformed students learning about peace, truth, and self-reliance with a handmade spinning wheel model.",
    alt: "Two uniformed Mount IQ students seated in front of a handmade charkha model for Gandhi Jayanthi",
    category: "Cultural Celebrations",
    aspect: "square",
  },
  {
    id: "first-year-awards-group",
    src: "/media/WhatsApp Image 2026-12-04 at 11.06.07 AM (2).jpeg",
    title: "1st Year Annual Celebration & Prize Distribution",
    caption:
      "Mount IQ International Pre-School & Annamalai Academy students and teachers celebrating achievements with medals, trophies, and certificates.",
    alt: "Large group of students and teachers holding certificates, medals, and trophies at the 1st Year Celebration",
    category: "Events & Awards",
    aspect: "landscape",
  },
  {
    id: "first-year-drawing-winners",
    src: "/media/WhatsApp Image 2026-12-04 at 11.06.08 AM.jpeg",
    title: "Drawing & Academy Achievers",
    caption:
      "Young artists beaming with their 1st Prize Drawing trophy, medals, and Annamalai Extra Curricular Centre certificates.",
    alt: "Students and teachers displaying Drawing 1st Prize trophies and certificates",
    category: "Events & Awards",
    aspect: "landscape",
  },
];

export const VIDEO_SHOWCASE: VideoMediaItem[] = [
  {
    id: "green-day-tour",
    src: "/media/WhatsApp Video 2026-12-04 at 11.06.06 AM.mp4",
    title: "Green Day Classroom Walkthrough",
    category: "Montessori Theme Day",
    orientation: "portrait",
    durationHint: "Original Classroom Video",
    description:
      "Step inside our Green Day classroom decorated with handmade vegetable & fruit cutouts, child-sized green chairs, balloons, and the Mount IQ Selaiyur emblem.",
    posterImage: "/media/WhatsApp Image 2026-12-04 at 11.06.05 AM.jpeg",
  },
  {
    id: "keyboard-music-class",
    src: "/media/WhatsApp Video 2026-12-04 at 11.06.46 AM.mp4",
    title: "Instrumental Keyboard Practice",
    category: "Annamalai Academy · Music",
    orientation: "landscape",
    durationHint: "Original Music Session",
    description:
      "A student practicing sheet music and melody skills on the electronic keyboard inside our dedicated music corner.",
  },
  {
    id: "terrace-karate-class",
    src: "/media/WhatsApp Video 2026-12-04 at 11.06.47 AM.mp4",
    title: "Open-Terrace Karate & Discipline Class",
    category: "Annamalai Academy · Fitness",
    orientation: "portrait",
    durationHint: "Original Training Video",
    description:
      "Instructor leading children through coordinated blocks, punches, and martial arts stances on our spacious open-air terrace.",
  },
];
