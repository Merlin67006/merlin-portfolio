/**
 * IEEE | Activities & Contributions Data
 * --------------------------------------
 * Completely independent from Achievements, Participation, and Certifications.
 * Manage all five IEEE subsections from this file without touching React components.
 *
 * Image paths go inside `public/images/ieee/` (e.g., `/images/ieee/workshop-1.jpg`).
 */

export const ieeeSectionMeta = {
  title: 'IEEE | Activities ',
  //subtitle:
    //'Dedicated portfolio of IEEE memberships, leadership roles, technical initiatives, workshops, media work, and community outreach.',
};

// A. IEEE Membership & Roles
export const ieeeMembershipRoles = [
  {
    id: 'ieee-role-member',
    title: 'IEEE Education Society Member',
    organization: 'IEEE & KPRIET IEEE Student Branch',
    period: '2026 - Present',
    status: 'Active Member',
    //description:
      //'Active student member engaged in technical societies, student branch activities, collaborative engineering events, and peer learning.',
    responsibilities: [
      'Participating in IEEE technical sessions, branch initiatives, and collaborative events.',
      'IEEE Member ID: 102277728',
    ],
    image: '',
    documentLink: '',
  },
 
  {
    id: 'ieee-role-media',
    title: 'Media & Promotion Contributor',
    organization: 'IEEE Education Society',
    period: 'Editable Period',
    status: 'Creative & Outreach',
    //description:
      //'Designing promotional creatives, event posters, and digital media assets to amplify visibility and participation across IEEE events.',
    responsibilities: [
      'Creating social media announcements, and promotional video edits.',
      'Coordinating outreach messaging for workshops and technical events.',
    ],
    image: '',
    documentLink: '',
  },

];

// B. IEEE Events & Workshops
export const ieeeEventsWorkshops = [
  {
    id: 'ieee-event-visit',
    title: 'Universal Foundation Visit',
    date: '2026',
    role: 'Coordinator',
    //description:
      //'Use this structure to document IEEE workshops, seminars, and student branch events you organized, volunteered for, or anchored.',
    photos: ['/images/ieee/visit.jpg'],
    registrationLink: '',
    isPlaceholder: true,
  },
  {
    id: 'ieee-event-opp',
    title: 'Exploring Oppurtunities and Scholarships in IEEE Education Society',
    date: '2026',
    role: 'Coordinator',
    //description:
      //'Use this structure to document IEEE workshops, seminars, and student branch events you organized, volunteered for, or anchored.',
    photos: ['/images/ieee/opp.jpg'],
    registrationLink: '',
    isPlaceholder: true,
  },
  {
    id: 'ieee-event-sus',
    title: 'Shaping Tomorrow with Sustainable Chemistry',
    date: '2026',
    role: 'Coordinator',
    //description:
      //'Use this structure to document IEEE workshops, seminars, and student branch events you organized, volunteered for, or anchored.',
    photos: ['/images/ieee/sus.jpg'],
    registrationLink: '',
    isPlaceholder: true,
  },
  {
    id: 'ieee-event-git',
    title: 'Gitronix - GitHub Workshop',
    date: '2026',
    role: 'Coordinator',
    //description:
      //'Use this structure to document IEEE workshops, seminars, and student branch events you organized, volunteered for, or anchored.',
    photos: ['/images/ieee/git.jpg'],
    registrationLink: '',
    isPlaceholder: true,
  },
  {
    id: 'ieee-event-res',
    title: 'Resume Optimization Lab',
    date: '2026',
    role: 'Coordinator',
    //description:
      //'Use this structure to document IEEE workshops, seminars, and student branch events you organized, volunteered for, or anchored.',
    photos: ['/images/ieee/res.jpg'],
    registrationLink: '',
    isPlaceholder: true,
  },{
    id: 'ieee-event-code',
    title: 'CodeQuest',
    date: '2026',
    role: 'Coordinator',
    //description:
      //'Use this structure to document IEEE workshops, seminars, and student branch events you organized, volunteered for, or anchored.',
    photos: ['/images/ieee/code.jpg'],
    registrationLink: '',
    isPlaceholder: true,
  },
];

