/**
 * Personal Information, Education, Navigation, and Resume Configuration
 * ---------------------------------------------------------------------
 * Edit this file to update your profile photo, bio, education entries,
 * or resume "Last Updated" label.
 */

export const personalData = {
  name: 'Merlin Vanetta V',
  initials: 'MV',
  greeting: "Hello, I'm Merlin Vanetta V",
  heroHeadline: 'Building Ideas Into Digital Experiences.',
  role: 'Computer Science Engineering Student | Aspiring Software Engineer',
  typingPhrases: [
    'Computer Science Engineering Student',
    'Aspiring Software Engineer',
    'Full Stack & ML Enthusiast',
    'IEEE Student Volunteer & Creator',
  ],
  shortIntro:
    'Designing thoughtful, reliable software solutions while bridging full-stack web engineering, machine learning, and technical community leadership.',
  college: 'KPR Institute of Engineering and Technology, Coimbatore',
  degree: 'B.E. Computer Science and Engineering',
  batch: '2024-2028',
  cgpa: '8.99/10',
  email: 'vmerlinvanetta@gmail.com',
  github: 'https://github.com/Merlin67006',
  linkedin: 'https://linkedin.com/in/merlin-vanetta-vincent-paul-ab2413328',
  location: 'Coimbatore, Tamil Nadu, India',

  // Place your photo in public/images/profile/profile.jpg (or .png and update the path below)
  profileImage: '/images/profile/professional_photo.jpeg',

  careerObjective:
    'I am a Computer Science Engineering student passionate about software development, problem-solving, and emerging technologies. I enjoy building practical applications, exploring new technologies, and continuously improving my technical skills. My goal is to become a skilled Software Engineer and contribute to meaningful technology solutions.',

  aboutParagraphs: [
    'I am currently pursuing my B.E. in Computer Science and Engineering (2024–2028) at KPR Institute of Engineering and Technology, Coimbatore, maintaining a CGPA of 8.99/10.',
    'My core interests span full-stack web development, object-oriented programming, and applied machine learning. Through hands-on internships and independent software builds, I enjoy translating complex requirements into clean, maintainable applications.',
    'Beyond coursework, I actively contribute to technical communities through IEEE initiatives, hackathons, and paper presentations, continuously sharpening my problem-solving mindset and collaborative engineering skills.',
  ],

  aboutHighlights: [
    { label: 'Degree', value: 'B.E. CSE (2024-2028)' },
    { label: 'Academic Standing', value: 'CGPA 8.99 / 10' },
    { label: 'Institution', value: 'KPRIET, Coimbatore' },
    { label: 'Focus Areas', value: 'Software Dev, Full-Stack Web, Machine Learning' },
  ],

  resume: {
    // Replace the file at public/documents/resume.pdf without changing this path
    filePath: '/documents/Merlin_Vanetta_V_Resume_CS112.pdf',
    fileName: 'Merlin_Vanetta_V_Resume_CS112.pdf',
    // Update this date whenever you replace public/documents/resume.pdf
    lastUpdated: 'December 2026',
    //note: 'Place your official resume PDF at public/documents/resume.pdf to enable embedded preview and instant download.',
  },
};

export const educationList = [
  {
    id: 'edu-bachelor',
    degree: 'B.E. Computer Science and Engineering',
    institution: 'KPR Institute of Engineering and Technology, Coimbatore',
    period: '2024 - 2028',
    score: 'CGPA: 8.99 / 10',
    status: 'Pursuing',
    //highlights: [
    //  'Core coursework in Data Structures & Algorithms, Database Management Systems, Computer Networks, and Machine Learning.',
    //  //'Active participant in hackathons, technical symposiums, and IEEE student initiatives.',
    //],
    isPlaceholder: false,
  },
  // Editable placeholder slots for school education — update with your actual school names, boards, years, and scores
  {
    id: 'edu-hsc',
    degree: 'Higher Secondary Education (Class XII)',
    institution: 'St. Joseph\'s Girls Higher Secondary School, Mellapudhur, Trichy',
    period: '2023 - 2024',
    score: '95 / 100 (Tamil Nadu State Board)',
    status: 'Completed',
    //highlights: [
    //  //'Update this entry in src/data/personalData.js with your Higher Secondary stream, school name, and achievements.',
    //],
    isPlaceholder: true,
  },
  {
    id: 'edu-sslc',
    degree: 'Secondary School Education (Class X)',
    institution: 'Good Shepherd Matriculation Higher Secondary School, Trichy',
    period: '2021 - 2022',
    score: '86.8 / 100 (Tamil Nadu State Board)',
    status: 'Completed',
    //highlights: [
    // // 'Update this entry in src/data/personalData.js or remove if not needed.',
    //],
    isPlaceholder: true,
  },
];

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'ieee', label: 'IEEE' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'participation', label: 'Participation' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];
