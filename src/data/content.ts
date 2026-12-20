// ─────────────────────────────────────────────────────────────
// All personal content lives here. Edit this file to update the site.
// Replace anything in [BRACKETS] or marked TODO with your real info.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Jasmine Ni',
  role: 'Data Science @ The University of Michigan',
  domain: 'jasmineni', // shown in the fake address bar only
  tagline:
    'Welcome to my little corner of the internet! Im a student, developer, and creative thinker with a passion for technology. Whether Im working with data, writing code, or picking up a new hobby, Im always looking for something new to learn and create.',
  location: 'New York, NY',
  status: 'Open to internships & research',
  email: 'jasni@umich.edu',
  github: 'https://github.com/jasni07',
  linkedin: 'https://www.linkedin.com/in/jasmineni2007/',
  resume: './resume.pdf',
  portrait: './portrait.jpg', 
};

export const interests = [
  { title: 'Computer Vision', text: 'Image segmentation, object detection, and scientific imaging.' },
  { title: 'Machine Learning', text: 'Building, evaluating, and interpreting predictive models.' },
  { title: 'Data Engineering', text: 'Designing efficient data pipelines and scalable data systems.' },
  { title: 'Software Engineering', text: 'Developing reliable, efficient, and user-focused applications.' },
  { title: 'Data Analytics', text: 'Uncovering meaningful insights through data exploration and visualization.' },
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
];

export type Experience = {
  role: string;
  org: string;
  date: string;
  points: string[];
  upcoming?: boolean;
};

// TO DO: ADD A CURRENT SUBTHING THAT MAKES CIRCLE GREEN
export const experience: Experience[] = [
  {
    role: 'Incoming Computer Vision Project Member',
    org: 'Multidisciplinary Design Program x Consumers Energy',
    date: 'Starting Jan 2027',
    points: [
      'Joining a 3-person computer vision subteam focused on automating power grid infrastructure inspections',
      'Responsible for developing and evaluating machine learning algorithms for utility asset defect detection',
    ],
    upcoming: true,
  },
  {
    role: 'Project Manager',
    org: 'Michigan Data Consulting x Alterea Inc.',
    date: 'Sep – Dec 2026',
    points: [
      'Led a team of 5 consultants, overseeing project direction, task delegation, and deliverables',
      'Served as the primary client liaison, coordinating market research and strategic recommendations',
    ],
  },
  {
    role: 'Computer Vision Research Assistant',
    org: 'Leiser Lab · University of Michigan',
    date: 'Apr – Oct 2026',
    points: [
      'Conducted computational research at the intersection of computer vision and biology',
      'Contributed to the development of automated image analysis methods for C. elegans research',
    ],
  },
  {
    role: 'Data Engineering Consultant',
    org: 'Michigan Data Consulting x Tauber Institute',
    date: 'Feb – May 2026',
    points: ['Co-built a data pipeline and interactive dashboard for the client'],
  },
  {
    role: 'Machine Learning Project Member',
    org: 'Michigan Data Science Team',
    date: 'Jan – May 2026',
    points: ['Collaborated on an applied machine learning project focused on healthcare analytics and stroke risk prediction'],
  },
];

export const education = {
  school: 'University of Michigan, Ann Arbor',
  degree: 'B.S. Data Science · Minor in Mathematics',
  date: 'Expected May 2028',
  coursework: [
    { code: 'EECS 445', name: 'Machine Learning', current: true },
    { code: 'EECS 485', name: 'Web Systems', current: true },
    { code: 'STATS 413', name: 'Applied Regression', current: true },
    { code: 'EARTH 205', name: 'Plate Tectonics and Geohazards', current: true },
    { code: 'EECS 281', name: 'Data Structures & Algorithms' },
    { code: 'EECS 280', name: 'Programming and Introductory Data Structures' },
    { code: 'EECS 183', name: 'Elementary Programming Concepts' },
    { code: 'DATASCI 101', name: 'Introduction to Data Science' },
    { code: 'STATS 425', name: 'Introduction to Probability' },
    { code: 'MATH 215', name: 'Multivariable and Vector Calculus' },
    { code: 'MATH 214', name: 'Applied Linear Algebra' },
    { code: 'EARTH 222', name: 'Introductory Oceanography' },
    { code: 'ASTRO 183', name: 'Introduction to Space Weather' },
    { code: 'ANTHRCUL 237', name: 'Digital Futures' },
    { code: 'ECON 101', name: 'Principles of Economics I' },
    { code: 'ENGLISH 125', name: 'Writing and Academic Inquiry' },
    { code: 'ALA 265', name: 'Topics for Professional Development' },
    { code: 'RCHUMS 101', name: 'First Year Seminar in Arts and Ideas' },

  ],
  organizations: [
    'Michigan Data Consulting',
    'Kappa Phi Lambda Sorority Inc.',
  ],
};

export const skills = {
  Languages: ['Python', 'C++', 'SQL' , 'R', 'Java', 'TypeScript', 'MATLAB'],
  'ML & Vision': ['scikit-learn', 'SAM3', 'Detectron2', 'YOLOv8', 'Mask R-CNN'],
  Data: ['Pandas', 'Streamlit', 'Data annotation', 'Model evaluation'],
  Tools: ['Git', 'Valgrind', 'AddressSanitizer', 'FastAPI', 'React', 'REST APIs', 'Linux', 'AWS', 'Tableau', 'Streamlit'],
};

export const hobbies = ['Musicals & theatre', 'Crocheting', 'Drawing', 'Fashion & makeup'];
