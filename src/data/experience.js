/**
 * Experience & Internships Data
 * -----------------------------
 * To add a new internship or role, copy an entry object and append it to the array.
 */

export const experienceList = [
  {
    id: 'exp-tremendous',
    company: 'Tremendous Technologies Pvt Ltd',
    role: 'Full Stack Developer Intern',
    duration: '15 Days',
    period: 'Internship',
    type: 'Full Stack Development',
    technologies: [
      'HTML',
      'CSS',
      'JavaScript',
      'React',
      'Node.js',
      'Express.js',
      'MongoDB',
    ],
    summary:
      'Developed a Mini Blog application with full CRUD functionality using REST APIs and MongoDB.',
    highlights: [
      'Built an end-to-end Mini Blog web application supporting create, read, update, and delete workflows.',
      'Designed RESTful backend endpoints with Express.js and connected persistent storage with MongoDB.',
      'Structured responsive frontend views using React, HTML, CSS, and JavaScript.',
    ],
  },
  {
    id: 'exp-tech-vedhu',
    company: 'Tech Vedhu',
    role: 'Machine Learning Intern',
    duration: 'Internship',
    period: 'Project-Based Internship',
    type: 'Machine Learning',
    technologies: [
      'Python',
      'NumPy',
      'Pandas',
      'Matplotlib',
      'Scikit-learn',
    ],
    summary:
      'Performed Principal Component Analysis (PCA) on the Iris dataset using Python and data science libraries.',
    highlights: [
      'Preprocessed and explored the Iris dataset with Pandas and NumPy.',
      'Applied Principal Component Analysis (PCA) using Scikit-learn for dimensionality reduction and feature variance analysis.',
      'Visualized reduced principal components and class separability with Matplotlib.',
    ],
  },

  /*
   * TEMPLATE FOR FUTURE INTERNSHIPS:
   * {
   *   id: 'exp-unique-id',
   *   company: 'Company Name',
   *   role: 'Role Title',
   *   duration: 'e.g., 4 Weeks / 2 Months',
   *   period: 'e.g., May 2026 – Jul 2026',
   *   type: 'Domain',
   *   technologies: ['Tech 1', 'Tech 2'],
   *   summary: 'One-line overview of what you built or researched.',
   *   highlights: [
   *     'Key contribution or deliverable 1',
   *     'Key contribution or deliverable 2',
   *   ],
   * },
   */
];
