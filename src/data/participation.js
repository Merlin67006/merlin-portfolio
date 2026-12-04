/**
 * Participation & Events Data
 * ---------------------------
 * Separate section for events participated in (hackathons, expos, paper presentations,
 * workshops, conferences, technical symposiums) independent of awards.
 *
 * Supported categories for filtering:
 * 'Hackathons' | 'Paper Presentations' | 'Workshops' | 'Technical Events' | 'Conferences'
 *
 * Store event photos & participation certificates in `public/images/participation/`.
 */

export const participationCategories = [
  'All',
  'Hackathons',
  'Paper Presentations',
  'Workshops',
  'Technical Events',
  'Conferences',
];

export const participationList = [
  {
    id: 'part-stem-expo-kpriet',
    eventName: 'Exploring Opportunities and Scholarships in IEEE Education Society',
    institution: 'KPR Institute of Engineering and Technology (KPRIET)',
    date: '2026',
    category: 'Workshops',
    role: 'Participant',
    //description:
      //'Participated in the STEM Innovators Expo at KPRIET, showcasing technical problem-solving and engineering innovation.',
    photos: ['/images/opp1.jpg'],
    certificateImage: '/images/participation/opp.jpg',
    externalLink: '',
  },
  {
    id: 'part-paper-kongu',
    eventName: 'Shrishti 2025',
    institution: 'PSG College of Technology, Coimbatore',
    date: '2025',
    category: 'Technical Events',
    role: 'Participant',
    //description:
      //'Presented a technical paper at Kongu Engineering College, strengthening research articulation and technical presentation skills.',
    photos: ['/images/psg1.jpg'],
    certificateImage: '/images/participation/psg.jpg',
    externalLink: '',
  },
  {
    id: 'part-hackathon-adobe',
    eventName: 'Adobe University Hackathon 2026',
    institution: 'Adobe University, Online',
    date: '2026',
    category: 'Hackathons',
    role: 'Participant',
    //description:
      //'Presented a technical paper at Kongu Engineering College, strengthening research articulation and technical presentation skills.',
    photos: ['/images/adobe1.jpg'],
    certificateImage: '/images/participation/adobe.jpg',
    externalLink: '',
  },
  {
    id: 'part-hackathon-tata',
    eventName: 'Tata Imagination Challenge 2026',
    institution: 'Tata Group, Online',
    category: 'Hackathons',
    role: 'Participant',
    //description:
      //'Presented a technical paper at Kongu Engineering College, strengthening research articulation and technical presentation skills.',
    photos: ['/images/tata1.jpg'],
    certificateImage: '/images/participation/tata.jpg',
    externalLink: '',
  },

  /*
   * TEMPLATE FOR ADDING NEW EVENTS (Hackathons, Workshops, Symposiums, Conferences):
   * {
   *   id: 'part-unique-id',
   *   eventName: 'Event Name',
   *   institution: 'Organizing Institution',
   *   date: 'Month Year',
   *   category: 'Hackathons', // Must match one of participationCategories
   *   role: 'Participant / Team Lead / Presenter',
   *   description: 'Details of what you built, presented, or learned.',
   *   photos: [
   *     '/images/participation/event-photo-1.jpg',
   *     '/images/participation/event-photo-2.jpg',
   *   ],
   *   certificateImage: '/images/participation/event-cert.jpg',
   *   externalLink: '',
   * },
   */
];
