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

// ── Project filters ──────────────────────────────────────────
// To add a new lab, org or course: add one { id, label } line to the
// right `subfilters` list, then use that id as a project's `subcategory`.
// To add a whole new category: add an id to ProjectCategory and a block below.

export type ProjectCategory = 'research' | 'organizations' | 'coursework' | 'personal';

export type FilterOption = { id: string; label: string };

export type FilterCategory = FilterOption & {
  id: ProjectCategory | 'featured' | 'all';
  subfilters?: FilterOption[];
};

export const projectFilters: FilterCategory[] = [
  { id: 'featured', label: 'Featured' },
  { id: 'all', label: 'All' },
  {
    id: 'research',
    label: 'Research',
    subfilters: [{ id: 'leiser-lab', label: 'Leiser Lab' }],
  },
  {
    id: 'organizations',
    label: 'Organizations',
    subfilters: [
      { id: 'mdc', label: 'Michigan Data Consulting (MDC)' },
      { id: 'mdp', label: 'Multidisciplinary Design Program (MDP)' },
      { id: 'mdst', label: 'Michigan Data Science Team (MDST)' },
    ],
  },
  {
    id: 'coursework',
    label: 'Coursework',
    subfilters: [
      { id: 'eecs-281', label: 'EECS 281' },
      { id: 'eecs-280', label: 'EECS 280' },
      { id: 'eecs-183', label: 'EECS 183' },
    ],
  },
  { id: 'personal', label: 'Personal' },
];

export type ProjectLink = { label: string; href: string };

export type Project = {
  title: string;
  org: string;
  date: string;
  summary: string;
  points: string[];
  tags: string[];
  category: ProjectCategory;
  subcategory?: string; // must match a subfilter id above, e.g. 'mdc' or 'eecs-281'
  featured?: boolean;
  links?: ProjectLink[]; // e.g. [{ label: 'GitHub', href: 'https://github.com/...' }]
};

export const projects: Project[] = [
  {
    title: 'Power Grid Infrastructure Defect Detection',
    category: 'organizations',
    subcategory: 'mdp',
    org: 'Multidisciplinary Design Program × Consumers Energy',
    date: 'Starting Jan 2027',
    summary: 'An automated computer vision system for identifying structural defects in power grid infrastructure through inspection imagery.',
    points: [
      'Develop computer vision models for utility asset classification and anomaly detection',
      'Identify infrastructure defects such as cracked power poles, leaning structures, and degraded transformers',
      'Improve automated inspection capabilities to support preventive maintenance and grid reliability',
    ],
    tags: ['Computer Vision', 'Machine Learning', 'Object Detection', 'Image Processing'],
    featured: true,
  },
  {
    title: 'Personal Portfolio Website',
    category: 'personal',
    subcategory: 'independent',
    org: 'Independent Project',
    date: 'Dec 2026',
    summary: 'A responsive personal portfolio designed around a custom browser-inspired interface to showcase my academic, professional, and personal work.',
    points: [
      'Designed a browser-inspired interface with interactive tabs and navigation',
      'Developed a reusable, component-based architecture using React and TypeScript',
      'Implemented a dynamic, multi-level project filtering system for exploring my project archive',
    ],
    tags: ['React', 'TypeScript', 'CSS', 'Frontend Development', 'UI/UX'],
    featured: true,
  },
  {
    title: 'Zookeeper Route Optimization',
    category: 'coursework',
    subcategory: 'eecs-281',
    org: 'EECS 281 · Project 4',
    date: 'Dec 2026',
    summary: 'A graph-based route optimization system implementing minimum spanning tree and traveling salesperson algorithms.',
    points: [
      'Implemented Prim’s algorithm to construct minimum spanning trees under geographic constraints',
      'Developed a cheapest-insertion heuristic for approximate traveling salesperson tours',
      'Implemented an exact branch-and-bound algorithm using MST-based lower bounds to prune the search space',
    ],
    tags: ['C++', 'Graph Algorithms', 'MST', 'TSP', 'Branch and Bound', 'Optimization'],
    featured: false,
  },
  {
    title: 'Competitive Market Analysis',
    category: 'organizations',
    subcategory: 'mdc',
    org: 'Michigan Data Consulting × Alterea Inc.',
    date: 'Sep – Dec 2026',
    summary: 'A comprehensive competitive market analysis for Agents of Influence, an educational game focused on media literacy.',
    points: [
      'Analyzed 10 direct and indirect competitors across pricing, marketing, gameplay, and accessibility',
      'Identified market gaps, competitive advantages, and opportunities for growth and expansion',
      'Developed and presented data-driven strategic recommendations to client stakeholders',
    ],
    tags: ['Market Research', 'Competitive Analysis', 'Data Analytics', 'Business Strategy'],
    featured: true,
  },
  {
    title: 'Log Manager',
    category: 'coursework',
    subcategory: 'eecs-281',
    org: 'EECS 281 · Project 3',
    date: 'Nov 2026',
    summary: 'An indexed log management system supporting efficient timestamp, category, and keyword-based searches.',
    points: [
      'Built hash-based indexes for category and keyword retrieval',
      'Implemented binary search over sorted log entries for timestamp and range queries',
      'Designed an interactive excerpt management system with sorting, searching, and editing functionality',
    ],
    tags: ['C++', 'Hash Tables', 'Binary Search', 'Indexing', 'Data Retrieval'],
    featured: false,
  },
  {
    title: 'Priority Queue Implementations',
    category: 'coursework',
    subcategory: 'eecs-281',
    org: 'EECS 281 · Project 2B',
    date: 'Oct 2026',
    summary: 'Three custom priority queue implementations demonstrating different underlying data structures and performance trade-offs.',
    points: [
      'Implemented sorted-array, binary heap, and pairing heap priority queues from scratch',
      'Used templates and custom comparators to support generic data types and ordering',
      'Implemented heap maintenance, priority updates, and dynamic memory management',
    ],
    tags: ['C++', 'Binary Heaps', 'Pairing Heaps', 'Templates', 'Data Structures'],
    featured: false,
  },
  {
    title: 'Stock Market Simulation',
    category: 'coursework',
    subcategory: 'eecs-281',
    org: 'EECS 281 · Project 2A',
    date: 'Oct 2026',
    summary: 'An event-driven stock exchange simulator that processes buy and sell orders and tracks trading activity.',
    points: [
      'Implemented order matching using priority queues with custom price and time-based comparators',
      'Computed running median transaction prices using a two-heap approach',
      'Tracked trader statistics and identified optimal historical buy and sell opportunities',
    ],
    tags: ['C++', 'Priority Queues', 'Heaps', 'Simulation', 'STL'],
    featured: false,
  },
  {
    title: 'C. elegans Image Segmentation',
    category: 'research',
    subcategory: 'leiser-lab',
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
    title: 'Treasure Hunt',
    category: 'coursework',
    subcategory: 'eecs-281',
    org: 'EECS 281 · Project 1',
    date: 'Sep 2026',
    summary: 'A configurable graph traversal system for locating treasure and reconstructing routes across a terrain-based map.',
    points: [
      'Implemented breadth-first and depth-first search using queue and stack traversal strategies',
      'Designed terrain-specific search logic and configurable exploration behavior',
      'Reconstructed paths using parent tracking and generated search statistics',
    ],
    tags: ['C++', 'BFS', 'DFS', 'Graph Traversal', 'Deque'],
    featured: false,
  },
  {
    title: 'Statistical Data Processing',
    category: 'coursework',
    subcategory: 'eecs-281',
    org: 'EECS 281 · Project 0',
    date: 'Sep 2026',
    summary: 'A command-line program for processing numerical datasets using different vector allocation strategies.',
    points: [
      'Implemented three data ingestion methods using different vector allocation strategies',
      'Explored memory allocation and efficient input processing',
    ],
    tags: ['C++', 'STL', 'Memory Management', 'Command-Line Parsing'],
    featured: false,
  },
  {
    title: 'Client Data Dashboard',
    category: 'organizations',
    subcategory: 'mdc',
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
    title: 'Stroke Risk Prediction',
    category: 'organizations',
    subcategory: 'mdst',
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
    title: 'Binary Search Tree and Map',
    category: 'coursework',
    subcategory: 'eecs-280',
    org: 'EECS 280 · Project 6',
    date: 'Apr 2026',
    summary: 'Custom implementations of a binary search tree and an associative key-value container modeled after the C++ Standard Library.',
    points: [
      'Implemented recursive tree traversal, insertion, searching, and invariant checking',
      'Developed a templated map container with custom comparators and iterator support',
      'Managed dynamic memory through recursive copying and destruction',
    ],
    tags: ['C++', 'Binary Search Trees', 'Recursion', 'Templates', 'Data Structures'],
    featured: false,
  },
  {
    title: 'Linked List Text Editor',
    category: 'coursework',
    subcategory: 'eecs-280',
    org: 'EECS 280 · Project 5',
    date: 'Mar – Apr 2026',
    summary: 'A text editor backend supported by a custom doubly linked list and iterator-based text buffer.',
    points: [
      'Implemented a templated doubly linked list with bidirectional iterators',
      'Developed text insertion, deletion, cursor navigation, and position tracking functionality',
      'Managed dynamic memory allocation and deep copying',
    ],
    tags: ['C++', 'Linked Lists', 'Iterators', 'Templates', 'Memory Management'],
    featured: false,
  },
  {
    title: 'Naive Bayes Text Classifier',
    category: 'coursework',
    subcategory: 'eecs-280',
    org: 'EECS 280 · Project 4',
    date: 'Mar 2026',
    summary: 'A supervised machine learning classifier that predicts discussion forum post categories based on textual content.',
    points: [
      'Implemented a Naive Bayes classifier from scratch in C++',
      'Used maps and sets for vocabulary extraction and word frequency tracking',
      'Calculated log-probability scores and evaluated classification accuracy on test datasets',
    ],
    tags: ['C++', 'Machine Learning', 'NLP', 'Naive Bayes', 'STL'],
    featured: false,
  },
  {
    title: 'Euchre',
    category: 'coursework',
    subcategory: 'eecs-280',
    org: 'EECS 280 · Project 3',
    date: 'Feb 2026',
    summary: 'An object-oriented simulation of the Euchre card game supporting human and automated players.',
    points: [
      'Implemented card comparison, deck management, trump selection, and scoring logic',
      'Used inheritance and polymorphism to support different player strategies',
      'Developed unit tests for individual game components',
    ],
    tags: ['C++', 'Object-Oriented Programming', 'Polymorphism', 'Unit Testing'],
    featured: false,
  },
  {
    title: 'Content-Aware Image Resizing',
    category: 'coursework',
    subcategory: 'eecs-280',
    org: 'EECS 280 · Project 2',
    date: 'Jan – Feb 2026',
    summary: 'An image processing system that resizes images while preserving visually important content using seam carving.',
    points: [
      'Implemented dynamic programming to identify minimum-energy pixel paths',
      'Developed matrix and image abstractions for pixel manipulation and image transformations',
      'Implemented horizontal and vertical seam carving algorithms',
    ],
    tags: ['C++', 'Image Processing', 'Dynamic Programming', 'Matrices'],
    featured: false,
  },
  {
    title: 'Statistical Analysis Library',
    category: 'coursework',
    subcategory: 'eecs-280',
    org: 'EECS 280 · Project 1',
    date: 'Jan 2026',
    summary: 'A statistical computing library for analyzing and comparing numerical datasets.',
    points: [
      'Implemented descriptive statistics including mean, median, standard deviation, and percentiles',
      'Developed unit tests to verify statistical calculations and handle edge cases',
    ],
    tags: ['C++', 'Statistics', 'Vectors', 'Unit Testing'],
    featured: false,
  },
  {
    title: 'Elevator Management Simulation',
    category: 'coursework',
    subcategory: 'eecs-183',
    org: 'EECS 183 · Final Project',
    date: 'Nov – Dec 2025',
    summary: 'An elevator scheduling simulation with an automated decision-making system designed to maximize passenger satisfaction.',
    points: [
      'Collaborated in a team of 4 to model elevators, floors, passengers, and building state',
      'Developed heuristic algorithms for elevator dispatch and passenger prioritization',
      'Implemented automated decision-making based on passenger demand and waiting time',
    ],
    tags: ['C++', 'Object-Oriented Programming', 'Simulation', 'Heuristic Algorithms'],
    featured: false,
  },
  {
    title: 'Battleship',
    category: 'coursework',
    subcategory: 'eecs-183',
    org: 'EECS 183 · Project 4',
    date: 'Oct 2025',
    summary: 'An object-oriented, command-line implementation of Battleship with computer-controlled opponents.',
    points: [
      'Developed modular classes for players, ships, positions, and game management',
      'Implemented random ship placement, grid-based gameplay, and computer opponent logic',
      'Developed test cases for individual classes and game functionality',
    ],
    tags: ['C++', 'Object-Oriented Programming', '2D Arrays', 'File I/O'],
    featured: false,
  },
  {
    title: 'Classical Cipher Toolkit',
    category: 'coursework',
    subcategory: 'eecs-183',
    org: 'EECS 183 · Project 3',
    date: 'Sep – Oct 2025',
    summary: 'A command-line encryption and decryption toolkit implementing three classical cipher algorithms.',
    points: [
      'Implemented Caesar, Vigenère, and Polybius ciphers',
      'Developed string manipulation, key validation, and character transformation functionality',
    ],
    tags: ['C++', 'Cryptography', 'String Manipulation', 'Arrays'],
    featured: false,
  },
  {
    title: 'Rock Paper Scissors',
    category: 'coursework',
    subcategory: 'eecs-183',
    org: 'EECS 183 · Project 2',
    date: 'Sep 2025',
    summary: 'An interactive, two-player command-line game with round-based scoring.',
    points: [
      'Implemented game logic, input validation, and winner determination',
      'Organized game functionality into reusable functions and developed test cases',
    ],
    tags: ['C++', 'Control Flow', 'Functions', 'Testing'],
    featured: false,
  },
  {
    title: 'Focaccia Recipe Calculator',
    category: 'coursework',
    subcategory: 'eecs-183',
    org: 'EECS 183 · Project 1',
    date: 'Sep 2025',
    summary: 'A command-line calculator for scaling recipes and estimating ingredient costs based on serving size.',
    points: [
      'Calculated ingredient quantities and purchasing costs using mathematical operations and unit conversions',
      'Generated a dynamically formatted shopping list based on user input',
    ],
    tags: ['C++', 'Arithmetic', 'Input/Output'],
    featured: false,
  },
];

export type Experience = {
  role: string;
  org: string;
  date: string;
  points: string[];
  upcoming?: boolean;
  current?: boolean;
};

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
  Tools: ['Git', 'Valgrind', 'AddressSanitizer', 'FastAPI', 'React', 'REST APIs', 'AWS', 'Tableau', 'Streamlit'],
};

// ── "Beyond Tech" tab ────────────────────────────────────────
// Photos go in /public (e.g. './friends-1.jpg'). Replace the sample paths and text.
// Any list you leave empty simply doesn't show.
export const life = {
  intro:
    "Outside of tech, I love exploring new cafés, going to concerts, traveling, gaming, and spending time with my friends. Here's a glimpse into that side of my life.",

  // Slideshow of you and your friends: one entry per photo
  friends: [
    { photo: './public/kappas.jpg', title: 'Kappa Phi Lambda', caption: 'My home away from home ♡', meta: 'December 2026' },
    { photo: './public/banquet.jpg', title: 'Banquet Formal', caption: 'Celebrating with my line and program educators', meta: 'April 2026' },
    { photo: './public/alphalin.png', title: 'Lineage', caption: 'Dinner with my big and triplets', meta: 'October 2026' },
    { photo: './public/seniorcitizens.JPG', title: 'Back Home', caption: 'High school graduation with some of my closest friends to this day', meta: 'June 2025' },
  ],

  // The group those people come from (add more blocks later if you join something else)
  community: [
    {
      name: 'Kappa Phi Lambda Sorority, Inc.',
      detail: 'Phi Chapter · Alpha Tau Class',
      roles: ['Fundraising Chair', 'Community Service Chair', 'Banquet Chair'],
      points: [
        'Led 6+ fundraising events and helped raise $3,500+ for chapter initiatives',
        'Coordinated 5+ community service events in partnership with local organizations',
        'Designed chapter merchandise and organized a nationwide merchandise drive',
        'Co-leading the planning of our annual formal and senior send-off honoring 15 graduating sisters',
      ],
    },
  ],

  // Favorites: photo is optional. Without one, the tile shows a soft colored icon.
  // icon options: coffee, ticket, shirt, sparkles, palette, gem, brush, heart
  favorites: [
    { title: 'Café hopping', icon: 'coffee', text: 'Slowly making my way through Ann Arbors café scene', photo: './matcha.png' },
    { title: 'Sewing', icon: 'shirt', text: 'Why buy it when I could (attempt to) make it myself?', photo: './sewing.JPG' },
    { title: 'Baking', icon: 'sparkles', text: 'Experimenting with recipes, with varying degrees of success', photo: './baking.JPG' },
    { title: 'Concerts', icon: 'ticket', text: 'Nothing beats hearing my favorite artists live', photo: './keshi.png' },
  ],

  // Auto-rotating travel slideshow
  travels: [
    { photo: './public/newyork.JPG', title: 'New York, USA', caption: 'Playing tourist in my own hometown.', meta: '2026' },
    { photo: './public/shanghai.png', title: 'Shanghai, China', caption: 'A summer of exploring, studying, and making new memories.', meta: '2026' },
    { photo: './public/shenzhen.png', title: 'Shenzhen, China', caption: 'Exploring one of China’s most modern cities.', meta: '2025' },
    { photo: './public/xian.png', title: 'Xi’an, China', caption: 'Exploring centuries of Chinese history and culture.', meta: '2025' },
  ],

  facts: [
    'I’ve watched the entirety of My Little Pony three times over.',
    'I’ve read thousands of chapters of historical romance webcomic slop.',
    'I’ve spent an unreasonable amount of time on the Rift.',
  ],
};
