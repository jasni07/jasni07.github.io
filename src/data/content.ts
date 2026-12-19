// ─────────────────────────────────────────────────────────────
// All personal content lives here. Edit this file to update the site.
// Replace anything in [BRACKETS] or marked TODO with your real info.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Jasmine Ni',
  role: 'Data Science @ University of Michigan',
  domain: 'jasmineni.dev', // shown in the fake address bar only
  tagline:
    'I build machine learning and data tools that turn messy information into something people can see and use, from segmenting worms under a microscope to dashboards for real clients.',
  location: 'Ann Arbor, MI',
  status: 'Open to internships & research',
  email: 'YOUR-EMAIL@umich.edu', // TODO
  github: 'https://github.com/jasni07',
  linkedin: 'https://www.linkedin.com/in/YOUR-HANDLE', // TODO
  resume: './resume.pdf', // TODO: put resume.pdf in the /public folder
  portrait: '', // TODO: e.g. './portrait.jpg' in /public. Empty shows a placeholder.
};

export const interests = [
  { title: 'Computer vision', text: 'Segmentation and detection for scientific images.' },
  { title: 'Machine learning', text: 'Building, comparing and explaining models.' },
  { title: 'Data analytics', text: 'Pipelines and dashboards that answer real questions.' },
];

export type Project = {
  title: string;
  org: string;
  date: string;
  summary: string;
  points: string[];
  tags: string[];
  featured?: boolean;
  link?: string;
};

export const projects: Project[] = [
  {
    title: 'C. elegans Image Segmentation',
    org: 'Leiser Lab · University of Michigan',
    date: 'Apr – Oct 2026',
    summary: 'Computer vision pipeline for segmenting C. elegans in microscopy images for aging research.',
    points: [
      'Annotated 300+ microscopy images for model training',
      'Wrote fine-tuning notebooks for SAM3 and Detectron2 Mask R-CNN',
      'Benchmarked models and moved to YOLOv8 after it performed best',
    ],
    tags: ['Python', 'SAM3', 'Detectron2', 'YOLOv8'],
    featured: true,
  },
  {
    title: 'Stroke Risk Prediction',
    org: 'Michigan Data Science Team',
    date: 'Jan – May 2026',
    summary: 'Classification models and an interactive app for predicting stroke risk.',
    points: [
      'Analyzed 5,000+ patient records',
      'Evaluated four scikit-learn classification models',
      'Co-built a Streamlit app focused on interpretability and uncertainty',
    ],
    tags: ['Python', 'scikit-learn', 'Streamlit'],
    featured: true,
  },
  {
    title: 'Client Data Dashboard',
    org: 'Michigan Data Consulting × Tauber Institute',
    date: 'Feb – May 2026',
    summary: 'A data pipeline and centralized dashboard with AI-generated summaries.',
    points: [
      'Built a cleaning and integration pipeline in Python and Pandas',
      'Designed interactive filters and structured data views',
      'Added AI-generated summaries for quick reading',
    ],
    tags: ['Python', 'Pandas', 'Dashboards', 'LLMs'],
    featured: true,
  },
  {
    title: 'Graph Search & Pathfinding',
    org: 'EECS 281',
    date: 'Sep 2026',
    summary: 'Configurable stack- and queue-based graph traversal with path reconstruction.',
    points: [
      'Modular input/output design',
      'Memory-debugged with Valgrind and AddressSanitizer',
    ],
    tags: ['C++', 'Algorithms', 'Graphs'],
  },
  {
    title: 'Elevators AI',
    org: 'EECS 183 Final Project',
    date: 'Dec 2025',
    summary: 'Co-authored the decision logic that moves elevators through a simulated building.',
    points: ['Handled building state, floor indexing and passenger tracking'],
    tags: ['C++', 'Simulation'],
  },
];

export type Experience = {
  role: string;
  org: string;
  date: string;
  points: string[];
  upcoming?: boolean;
};

export const experience: Experience[] = [
  {
    role: 'Team Member',
    org: 'Multidisciplinary Design Program · Consumers Energy',
    date: 'Starting Jan 2027',
    points: ['Sponsored engineering team project.'],
    upcoming: true,
  },
  {
    role: 'Project Lead',
    org: 'Michigan Data Consulting · Alterea Inc.',
    date: 'Sep – Dec 2026',
    points: ['Led a team of 5 consultants', 'Analyzed 10 competitors for the client'],
  },
  {
    role: 'Laboratory Assistant & Computer Vision Researcher',
    org: 'Leiser Lab · University of Michigan',
    date: '2025 – 2026',
    points: [
      'Support daily operations for an aging-research lab',
      'Built segmentation models for C. elegans microscopy images',
      'Contributed code and datasets intended for publication',
    ],
  },
  {
    role: 'Data Consultant',
    org: 'Michigan Data Consulting · Tauber Institute',
    date: 'Feb – May 2026',
    points: ['Built a data pipeline and interactive dashboard for the client'],
  },
  {
    role: 'Machine Learning Team Member',
    org: 'Michigan Data Science Team',
    date: 'Jan – May 2026',
    points: ['Stroke risk prediction models and Streamlit app'],
  },
];

export const education = {
  school: 'University of Michigan',
  degree: 'B.S. Data Science · Minor in Mathematics',
  date: 'Expected 2028',
  coursework: [
    { code: 'EECS 183', name: 'Elementary Programming Concepts' },
    { code: 'EECS 281', name: 'Data Structures & Algorithms' },
    { code: 'EECS 445', name: 'Machine Learning', current: true },
    { code: 'EECS 485', name: 'Web Systems', current: true },
    { code: 'STATS 413', name: 'Applied Regression', current: true },
  ],
  organizations: [
    'Michigan Data Science Team',
    'Michigan Data Consulting',
    'Girls in EECS (GEECS)',
    'Chinese Student Association',
    'Kappa Phi Lambda: Fundraising Chair',
  ],
};

export const skills = {
  Languages: ['Python', 'C++'],
  'ML & Vision': ['scikit-learn', 'SAM3', 'Detectron2', 'YOLOv8', 'Mask R-CNN'],
  Data: ['Pandas', 'Streamlit', 'Data annotation', 'Model evaluation'],
  Tools: ['Git', 'Valgrind', 'AddressSanitizer'],
};

export const hobbies = ['Musicals & theatre', 'Crocheting', 'Drawing', 'Fashion & makeup'];
