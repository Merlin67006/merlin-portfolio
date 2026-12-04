/**
 * Projects Portfolio Data
 * -----------------------
 * Add new projects by appending an object to `projectsList`.
 * Store screenshots inside `public/images/projects/` and reference them
 * as `/images/projects/filename.png`.
 *
 * Leave `githubUrl` or `liveUrl` as empty string `""` if not yet published;
 * the UI will gracefully show that the link is not yet added rather than faking a URL.
 */

export const projectsList = [
  {
    id: 'proj-cabincheck',
    title: 'CabinCheck',
    category: 'Software Application',
    shortDescription:
      'A practical software solution focused on streamlined cabin/availability inspection and tracking workflows.',
    //fullDescription:
      //'CabinCheck is designed to simplify status monitoring, structured record keeping, and user-friendly check-ins. Update this description in src/data/projects.js with your exact architecture, features, and screenshots.',
    technologies: ['React', 'JavaScript', 'CSS'],
    image: '/images/projects/cabin.jpg',
    //screenshots: ['/images/projects/cabincheck.png'],
    githubUrl: '', // Add your GitHub repository URL when ready
    liveUrl: '',   // Add your deployed live demo URL when ready
    highlights: [
      'Developed a web application to manage aircraft details, flight schedules, and seat allocation with an interactive interface.',
      'Implemented separate access for Administrators, Operations Managers, and Operations Staff using JWT authentication.',
      'Enabled staff to manage assigned flights, monitor flight status, and report cabin-related issues with MongoDB-based data storage.',
    ],
  },
  {
    id: 'proj-med-ocr',
    title: 'AI-Based Medical Prescription Recognition ',
    category: 'Healthcare',
    shortDescription:
      'Built an AI-based system to extract handwritten medical prescription text Applied OCR techniques for text recognition ',
    //fullDescription:
      //'Smart Water Usage Audit helps track usage across categories and visualize consumption metrics to encourage sustainable resource management. Update this entry in src/data/projects.js with your exact metrics and screenshots.',
    technologies: ['React.js', 'Vite', 'Tailwind CSS','TrOCR', 'OpenFDA', 'MongoDB'],
    image: '/images/projects/ocr.jpg',
    //screenshots: ['/images/projects/smart-water-audit.png'],
    githubUrl: '',
    liveUrl: '',
    highlights: [
      'Extracts medicine names and dosage instructions from handwritten medical prescriptions using OCR.',
      'Converts extracted medical information into simple, understandable language with multilingual support.',
      'Identifies unclear or low-confidence text and allows users to verify and correct extracted information.',
    ],
  },
  {
    id: 'proj-road-maintain',
    title: 'Road Maintenance Portal',
    category: 'Web & AI Integration',
    shortDescription:
      'A platform for managing and optimizing road maintenance operations with AI-driven insights.',
    //fullDescription:
      //'Road Maintenance Portal helps streamline road maintenance tasks and provides actionable insights for efficient resource allocation. Update this entry in src/data/projects.js with your exact metrics and screenshots.',
    technologies: ['HTML', 'JavaScript', 'CSS','Node.js', 'Express', 'MongoDB'],
    image: '/images/projects/road.jpg',
    //screenshots: ['/images/projects/road-maintain.png'],
    githubUrl: '',
    liveUrl: '',
    highlights: [
      'Developed a web portal that allows users to report road damage, potholes, and maintenance-related issues.',
      'Enables authorities to review submitted complaints, monitor reported issues, and track maintenance progress.',
      'Provides a centralized platform to manage road complaints and improve communication between citizens and maintenance teams.',
    ],
  },
  

  /*
   * TEMPLATE FOR NEW PROJECTS:
   * {
   *   id: 'proj-new-id',
   *   title: 'Your Project Title',
   *   category: 'Full Stack / AI / Mobile',
   *   shortDescription: 'Concise 1–2 sentence summary shown on the project card.',
   *   fullDescription: 'Detailed explanation shown inside the View Details modal.',
   *   technologies: ['React JS', 'Node.js', 'MongoDB'],
   *   image: '/images/projects/your-cover.png',
   *   screenshots: [
   *     '/images/projects/your-cover.png',
   *     '/images/projects/your-screen-2.png',
   *   ],
   *   githubUrl: 'https://github.com/Merlin67006/your-repo',
   *   liveUrl: 'https://your-demo-link.com',
   *   highlights: [
   *     'Key feature or architectural decision 1',
   *     'Key feature or measurable result 2',
   *   ],
   * },
   */
];
