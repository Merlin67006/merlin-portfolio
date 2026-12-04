/**
 * Certifications Data
 * -------------------
 * Designed to scale smoothly to 10, 20, 30+ certificates with search & category filtering.
 *
 * Allowed categories:
 * 'Infosys Springboard' | 'Java' | 'Red Hat' | 'Programming' | 'AI/ML' | 'Other'
 *
 * Store certificate preview images (JPG/PNG) in: `public/images/certificates/`
 * Store original PDF certificates in: `public/documents/certificates/`
 * You can provide `image`, `pdfUrl`, or both!
 */

export const certificationCategories = [
  'All',
  'Infosys Springboard',
  'Java',
  'Red Hat',
  'Programming',
  'AI/ML',
  'Other',
];

export const certificationsList = [
  {
    id: 'cert-rhcsa-ex200',
    title: 'Red Hat Certified System Administrator (RHCSA - EX200)',
    organization: 'Red Hat',
    category: 'Red Hat',
    issueDate: '2025-2028',
    credentialId: '250-190-964', // Add your official credential ID when ready
   // verificationUrl: '', // Add official Red Hat verification URL if desired
    image: '/images/certificates/red.jpg',
    pdfUrl: '/documents/certificates/RedHat Certificate.pdf',
    description:
      'Hands-on Linux system administration certification validating file systems, permissions, user management, networking, and security configuration.',
  },
  {
    id: 'cert-infosys-ai',
    title: 'Introduction to AI',
    organization: 'Infosys Springboard',
    category: 'Infosys Springboard',
    tags: ['AI/ML'], // Optional secondary categories for search/filtering
    issueDate: '2026',
    //credentialId: '',
    //verificationUrl: '',
    image: '/images/certificates/intro.jpg',
    pdfUrl: '/documents/certificates/AI-Infosys-Cert.pdf',
    //description:
      //'Completed AI and Machine Learning coursework on Infosys Springboard. Duplicate this template to add each individual Infosys Springboard AI/ML certificate.',
  },
  {
    id: 'cert-infosys-cv',
    title: 'Computer Vision 101',
    organization: 'Infosys Springboard',
    category: 'Infosys Springboard',
    tags: ['AI/ML'], // Optional secondary categories for search/filtering
    issueDate: '2026',
    //credentialId: '',
    //verificationUrl: '',
    image: '/images/certificates/cv.jpg',
    pdfUrl: '/documents/certificates/Computer vision-infosys-cert.pdf',
    //description:
      //'Completed AI and Machine Learning coursework on Infosys Springboard. Duplicate this template to add each individual Infosys Springboard AI/ML certificate.',
  },{
    id: 'cert-infosys-ds',
    title: 'Introduction to Data Science',
    organization: 'Infosys Springboard',
    category: 'Infosys Springboard',
    tags: ['AI/ML'], // Optional secondary categories for search/filtering
    issueDate: '2026',
    //credentialId: '',
    //verificationUrl: '',
    image: '/images/certificates/ds.jpg',
    pdfUrl: '/documents/certificates/Data Science infosys.pdf',
    //description:
      //'Completed AI and Machine Learning coursework on Infosys Springboard. Duplicate this template to add each individual Infosys Springboard AI/ML certificate.',
  },{
    id: 'cert-infosys-dl',
    title: 'Introduction to Deep Learning',
    organization: 'Infosys Springboard',
    category: 'Infosys Springboard',
    tags: ['AI/ML'], // Optional secondary categories for search/filtering
    issueDate: '2026',
    //credentialId: '',
    //verificationUrl: '',
    image: '/images/certificates/dl.jpg',
    pdfUrl: '/documents/certificates/Deep-learning-infosys-cert.pdf',
    //description:
      //'Completed AI and Machine Learning coursework on Infosys Springboard. Duplicate this template to add each individual Infosys Springboard AI/ML certificate.',
  },{
    id: 'cert-infosys-dl-dev',
    title: 'Deep Learning for Developers',
    organization: 'Infosys Springboard',
    category: 'Infosys Springboard',
    tags: ['AI/ML'], // Optional secondary categories for search/filtering
    issueDate: '2026',
    //credentialId: '',
    //verificationUrl: '',
    image: '/images/certificates/dl-dev.jpg',
    pdfUrl: '/documents/certificates/DL-for-developers-Infosys.pdf',
    //description:
      //'Completed AI and Machine Learning coursework on Infosys Springboard. Duplicate this template to add each individual Infosys Springboard AI/ML certificate.',
  },{
    id: 'cert-infosys-gen',
    title: 'Generative Models for Developers',
    organization: 'Infosys Springboard',
    category: 'Infosys Springboard',
    tags: ['AI/ML'], // Optional secondary categories for search/filtering
    issueDate: '2026',
    //credentialId: '',
    //verificationUrl: '',
    image: '/images/certificates/gen.jpg',
    pdfUrl: '/documents/certificates/generative-model-infosys-crt.pdf',
    //description:
      //'Completed AI and Machine Learning coursework on Infosys Springboard. Duplicate this template to add each individual Infosys Springboard AI/ML certificate.',
  },{
    id: 'cert-infosys-gpt',
    title: 'Introduction to OpenAI GPT Models',
    organization: 'Infosys Springboard',
    category: 'Infosys Springboard',
    tags: ['AI/ML'], // Optional secondary categories for search/filtering
    issueDate: '2026',
    //credentialId: '',
    //verificationUrl: '',
    image: '/images/certificates/gpt.jpg',
    pdfUrl: '/documents/certificates/Gpt-models-infosys-cert.pdf',
    //description:
      //'Completed AI and Machine Learning coursework on Infosys Springboard. Duplicate this template to add each individual Infosys Springboard AI/ML certificate.',
  },{
    id: 'cert-infosys-nlp',
    title: 'Introduction to Natural Language Processing',
    organization: 'Infosys Springboard',
    category: 'Infosys Springboard',
    tags: ['AI/ML'], // Optional secondary categories for search/filtering
    issueDate: '2026',
    //credentialId: '',
    //verificationUrl: '',
    image: '/images/certificates/nl.jpg',
    pdfUrl: '/documents/certificates/Infosys-NLP-cert.pdf',
    //description:
      //'Completed AI and Machine Learning coursework on Infosys Springboard. Duplicate this template to add each individual Infosys Springboard AI/ML certificate.',
  },{
    id: 'cert-infosys-open',
    title: 'OpenAI Generative Pre-trained Transformer 3 (GPT-3) for Developers',
    organization: 'Infosys Springboard',
    category: 'Infosys Springboard',
    tags: ['AI/ML'], // Optional secondary categories for search/filtering
    issueDate: '2026',
    //credentialId: '',
    //verificationUrl: '',
    image: '/images/certificates/open.jpg',
    pdfUrl: '/documents/certificates/openai-infosys-cert.pdf',
    //description:
      //'Completed AI and Machine Learning coursework on Infosys Springboard. Duplicate this template to add each individual Infosys Springboard AI/ML certificate.',
  },
  {
    id: 'cert-java-jav',
    title: 'Java Programming Certification',
    organization: 'CodeChef',
    category: 'Java',
    //tags: ['Programming'],
    issueDate: '2026',
    //credentialId: '',
    //verificationUrl: '',
    image: '/images/certificates/learn.jpg',
    pdfUrl: '/documents/certificates/Learn Java.pdf',
    //description:
      //'Object-oriented programming, collections, exception handling, and core Java fundamentals. Duplicate this block for each Java certificate.',
  },
  {
    id: 'cert-java-prac',
    title: 'Java Programming Certification',
    organization: 'CodeChef',
    category: 'Java',
    //tags: ['Programming'],
    issueDate: '2026',
    //credentialId: '',
    //verificationUrl: '',
    image: '/images/certificates/prac.jpg',
    pdfUrl: '/documents/certificates/Practice Java.pdf',
    //description:
      //'Object-oriented programming, collections, exception handling, and core Java fundamentals. Duplicate this block for each Java certificate.',
  },{
    id: 'cert-java-bas',
    title: 'Java Programming Certification',
    organization: 'CodeChef',
    category: 'Java',
    //tags: ['Programming'],
    issueDate: '2026',
    //credentialId: '',
    //verificationUrl: '',
    image: '/images/certificates/bas.jpg',
    pdfUrl: '/documents/certificates/Practice Basic Math.pdf',
    //description:
      //'Object-oriented programming, collections, exception handling, and core Java fundamentals. Duplicate this block for each Java certificate.',
  },{
    id: 'cert-java-diff',
    title: 'Java Programming Certification',
    organization: 'CodeChef',
    category: 'Java',
    //tags: ['Programming'],
    issueDate: '2026',
    //credentialId: '',
    //verificationUrl: '',
    image: '/images/certificates/diff.jpg',
    pdfUrl: '/documents/certificates/500 difficulty rating.pdf',
    //description:
      //'Object-oriented programming, collections, exception handling, and core Java fundamentals. Duplicate this block for each Java certificate.',
  },{
    id: 'cert-java-prob',
    title: 'Java Programming Certification',
    organization: 'CodeChef',
    category: 'Java',
    //tags: ['Programming'],
    issueDate: '2026',
    //credentialId: '',
    //verificationUrl: '',
    image: '/images/certificates/prob.jpg',
    pdfUrl: '/documents/certificates/Java Problem Solving.pdf',
    //description:
      //'Object-oriented programming, collections, exception handling, and core Java fundamentals. Duplicate this block for each Java certificate.',
  },
  {
    id: 'cert-program-db',
    title: 'MongoDB Basics For Students',
    organization: 'MongoDB',
    category: 'Programming',
    //tags: ['AI/ML'], // Optional secondary categories for search/filtering
    issueDate: '2026',
    //credentialId: '',
    //verificationUrl: '',
    image: '/images/certificates/db.jpg',
    pdfUrl: '/documents/certificates/MongoDB cert.pdf',
    //description:
      //'Completed AI and Machine Learning coursework on Infosys Springboard. Duplicate this template to add each individual Infosys Springboard AI/ML certificate.',
  },
  {
    id: 'cert-nptel-cyber',
    title: 'Cyber Security and Privacy',
    organization: 'NPTEL',
    category: 'Other',
    //tags: ['AI/ML'], // Optional secondary categories for search/filtering
    issueDate: '2025',
    //credentialId: '',
    //verificationUrl: '',
    image: '/images/certificates/cyber.jpg',
    pdfUrl: '/documents/certificates/Cyber Security and Privacy (1).pdf',
    //description:
      //'Completed AI and Machine Learning coursework on Infosys Springboard. Duplicate this template to add each individual Infosys Springboard AI/ML certificate.',
  },{
    id: 'cert-nptel-nlp',
    title: 'Neural Networks for Computer Vision and Natural Language Processing',
    organization: 'NPTEL',
    category: 'Other',
    //tags: ['AI/ML'], // Optional secondary categories for search/filtering
    issueDate: '2026',
    //credentialId: '',
    //verificationUrl: '',
    image: '/images/certificates/nlp.jpg',
    pdfUrl: '/documents/certificates/Neural_Networks_NPTEL.pdf',
    //description:
      //'Completed AI and Machine Learning coursework on Infosys Springboard. Duplicate this template to add each individual Infosys Springboard AI/ML certificate.',
  },{
    id: 'cert-program-code',
    title: 'Samsung Innovation Campus - Coding and Programming',
    organization: 'Samsung Innovation Campus',
    category: 'Programming',
    //tags: ['AI/ML'], // Optional secondary categories for search/filtering
    issueDate: '2026',
    //credentialId: '',
    //verificationUrl: '',
    image: '/images/certificates/sam.jpg',
    pdfUrl: '/documents/certificates/Merlin_Vanetta_V_Certificate.pdf',
    //description:
      //'Completed AI and Machine Learning coursework on Infosys Springboard. Duplicate this template to add each individual Infosys Springboard AI/ML certificate.',
  },{
    id: 'cert-program-mat',
    title: 'Matlab Onramp',
    organization: 'MathWorks',
    category: 'Programming',
    //tags: ['AI/ML'], // Optional secondary categories for search/filtering
    issueDate: '2025',
    //credentialId: '',
    //verificationUrl: '',
    image: '/images/certificates/mat.jpg',
    pdfUrl: '/documents/certificates/certificate.pdf',
    //description:
      //'Completed AI and Machine Learning coursework on Infosys Springboard. Duplicate this template to add each individual Infosys Springboard AI/ML certificate.',
  },

  /*
   * ============================================================================
   * HOW TO ADD 10, 20, 30+ INFOSYS SPRINGBOARD, JAVA, OR OTHER CERTIFICATES:
   * Copy the object below, paste it inside `certificationsList`, and update fields.
   * ============================================================================
   * {
   *   id: 'cert-unique-slug-01',
   *   title: 'Exact Certificate Name',
   *   organization: 'Infosys Springboard', // e.g., 'Infosys Springboard', 'Oracle', 'Coursera', 'NPTEL'
   *   category: 'Infosys Springboard',     // 'Infosys Springboard' | 'Java' | 'Red Hat' | 'Programming' | 'AI/ML' | 'Other'
   *   tags: ['AI/ML'],                     // Optional extra category tags
   *   issueDate: 'Month Year',
   *   credentialId: '',                    // Optional
   *   verificationUrl: '',                 // Optional verification URL
   *   image: '/images/certificates/cert-image.jpg',
   *   pdfUrl: '/documents/certificates/cert-file.pdf',
   *   description: 'Short note on skills covered.',
   * },
   */
];
