/**
 * Achievements Data
 * -----------------
 * Separate section for actual awards, prizes, honours, and recognitions.
 * Store award/certificate images in `public/images/achievements/`.
 */

export const achievementsList = [
  {
    id: 'ach-data-wars-2026',
    title: 'DATA WARS 2026 — Second Prize',
    institution: 'SRM Institute of Science and Technology, Tiruchirappalli',
    date: '2026',
    award: 'Second Prize',
    //prize: '₹3,000 Cash Prize',
    category: 'Competition Award',
    description:
      'Secured Second Prize with a ₹3,000 cash award at DATA WARS 2026 hosted by SRM Institute of Science and Technology, Tiruchirappalli.',
    image: '/images/achievements/data.jpg',
    proofLink: '', // Add certificate / verification link if available
  },
{
    id: 'ach-stem-expo-kpriet',
    title: 'STEM Innovators Expo - 2025',
    eventName: '',
    institution: 'KPR Institute of Engineering and Technology (KPRIET)',
    date: '2025',
    award: 'Winner',
    category: 'Technical Events',
    role: 'Participant / Exhibitor',
    description:
      'Participated in the STEM Innovators Expo at KPRIET, showcasing technical problem-solving and engineering innovation.',
   // photos: ['/images/participation/stem-innovators-expo.jpg'],
    //certificateImage: 'C:\\Users\\vmerl\\.gemini\\antigravity\\scratch\\merlin-portfolio\\public\\images\\achievements\\eco.jpg',
    image: '/images/achievements/stem.jpg',
    externalLink: '',
  },
  {
    id: 'ach-paper-kongu',
    title: 'EcoFest - 2025',
    eventName: 'Paper Presentation',
    institution: 'Kongu Engineering College',
    date: '2025',
    award: 'Second Prize',
    category: 'Paper Presentations',
    role: 'Presenter',
    description:
      'Presented a technical paper at Kongu Engineering College, strengthening research articulation and technical presentation skills.',
    //photos: ['/images/participation/kongu-paper-presentation.jpg'],
    //certificateImage: '/images/participation/kongu-paper-cert.jpg',
    image: '/images/achievements/eco.jpg',
    externalLink: '',
  }
  /*
   * TEMPLATE FOR FUTURE ACHIEVEMENTS (Hackathons, Paper Awards, Competitions):
   * {
   *   id: 'ach-unique-id',
   *   title: 'Achievement Title',
   *   institution: 'Event or Organizing Institution',
   *   date: 'Month Year',
   *   award: 'First Prize / Winner / Finalist',
   *   prize: 'Optional Prize Details (e.g., ₹5,000 / Trophy)',
   *   category: 'Hackathon / Paper Presentation / Academic',
   *   description: 'Brief summary of your solution or recognition.',
   *   image: '/images/achievements/your-photo.jpg',
   *   proofLink: '',
   * },
   */
];
