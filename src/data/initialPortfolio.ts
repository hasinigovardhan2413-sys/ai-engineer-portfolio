import type {
  AchievementItem,
  CertificationItem,
  CourseItem,
  EducationItem,
  InternshipItem,
  PortfolioProfileData,
  ProjectItem,
  SkillCategoryItem,
} from '../types/portfolio';

export const INITIAL_PROFILE: PortfolioProfileData = {
  id: 'main',
  published: true,
  seeded: false,
  authorUid: 'initial',
  fullName: 'BHAGYA SRI GANUGULA',
  primaryRole: 'AI/ML Engineer',
  animatedRoles: [
    'Aspiring AI/ML Engineer',
    'Machine Learning Developer',
    'NLP & Generative AI Builder',
    'Data Analytics Practitioner',
  ],
  headlineBio:
    'B.Tech Computer Science and Engineering (Artificial Intelligence) student graduating in 2028. Focused on building practical machine learning pipelines, natural language processing models, and structured data analytics workflows.',
  location: 'Visakhapatnam, India',
  availabilityLabel: 'B.Tech CSE (AI) · Class of 2028',
  emailAddress: 'hasinigovardhan2413@gmail.com',
  githubUrl: 'https://github.com/hasinigovardhan2413-sys',
  linkedinUrl: 'https://www.linkedin.com/in/bhagya-sri-ganugula-210881405',
  resumeUrl: '/resume.pdf',
  heroImageUrl: '/images/hero_neural_architecture_1796227451926.jpg',
  aboutHeading:
    'Engineering intelligent systems from structured data to applied models.',
  aboutParagraphs: [
    'I am pursuing a B.Tech in Computer Science and Engineering with a specialization in Artificial Intelligence, expected to graduate in 2028. My academic and technical work focuses on transforming raw datasets into well-engineered features, classical ML pipelines, and language-aware applications.',
    'Through internships in machine learning and data analytics alongside applied projects in clustering, computer vision, and NLP, I prioritize clean Python code, reproducible notebooks, and clear technical communication.',
  ],
  interests: [
    'Artificial Intelligence',
    'Machine Learning',
    'Generative AI',
    'Natural Language Processing',
    'Data Analytics',
    'Python Development',
  ],
};

export const INITIAL_SKILLS: SkillCategoryItem[] = [
  {
    id: 'skill-programming',
    published: true,
    authorUid: 'initial',
    category: 'Programming',
    summary:
      'Core languages for software logic, scripting, and object-oriented problem solving.',
    items: ['Python', 'Java', 'Object-Oriented Programming', 'Python Development'],
    displayOrder: 1,
  },
  {
    id: 'skill-ai-ml',
    published: true,
    authorUid: 'initial',
    category: 'AI/ML',
    summary:
      'Supervised, unsupervised, and language-focused machine learning modeling.',
    items: [
      'Machine Learning',
      'Artificial Intelligence',
      'Natural Language Processing',
      'Generative AI',
      'Scikit-learn',
    ],
    displayOrder: 2,
  },
  {
    id: 'skill-data-science',
    published: true,
    authorUid: 'initial',
    category: 'Data Science',
    summary:
      'Numerical computation, tabular transformation, exploratory analysis, and plotting.',
    items: [
      'Data Analysis',
      'Data Visualization',
      'NumPy',
      'Pandas',
      'Matplotlib',
    ],
    displayOrder: 3,
  },
  {
    id: 'skill-tools',
    published: true,
    authorUid: 'initial',
    category: 'Tools',
    summary:
      'Notebook experimentation, IDE workflows, version control, and spreadsheet analysis.',
    items: [
      'Google Colab',
      'Jupyter Notebook',
      'VS Code',
      'Git',
      'GitHub',
      'Excel',
    ],
    displayOrder: 4,
  },
  {
    id: 'skill-databases',
    published: true,
    authorUid: 'initial',
    category: 'Databases',
    summary: 'Structured querying, filtering, and relational dataset aggregation.',
    items: ['SQL', 'Relational Querying', 'Data Aggregation'],
    displayOrder: 5,
  },
];

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'customer-segmentation',
    published: true,
    authorUid: 'initial',
    title: 'Customer Segmentation',
    category: 'Machine Learning',
    description:
      'Unsupervised clustering pipeline that groups customer records into distinct behavioral segments for analytical profiling.',
    problemStatement:
      'Raw customer purchase and demographic tables lack clear structural groupings, making targeted segmentation difficult without automated pattern discovery.',
    contribution:
      'Implemented data cleaning, feature scaling with Pandas and NumPy, cluster modeling in Scikit-learn, and multi-feature cluster plots using Matplotlib.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib'],
    imageUrl: '/images/project_customer_segmentation_1796227452057.jpg',
    githubUrl: '',
    liveDemoUrl: '',
    completionDate: '2026',
  },
  {
    id: 'hand-gesture-recognition',
    published: true,
    authorUid: 'initial',
    title: 'Hand Gesture Recognition',
    category: 'Computer Vision',
    description:
      'Vision-based classification workflow recognizing distinct hand gestures from spatial image inputs.',
    problemStatement:
      'Touchless human-computer interaction requires reliable classification of varied hand shapes and orientations under differing visual framing.',
    contribution:
      'Built the image preprocessing pipeline, extracted normalized spatial feature arrays, trained the gesture classifier in Python, and verified class predictions.',
    technologies: ['Python', 'Machine Learning', 'Scikit-learn', 'NumPy', 'Matplotlib'],
    imageUrl: '/images/project_hand_gesture_1796227452629.jpg',
    githubUrl: '',
    liveDemoUrl: '',
    completionDate: '2026',
  },
  {
    id: 'svm-image-classification',
    published: true,
    authorUid: 'initial',
    title: 'Support Vector Machine for Image Classification',
    category: 'Computer Vision',
    description:
      'Margin-based supervised image classifier built with Scikit-learn Support Vector Machines.',
    problemStatement:
      'High-dimensional pixel matrices require disciplined dimensionality handling and kernel boundary tuning to separate image categories cleanly.',
    contribution:
      'Constructed train/test image splits, scaled flattened feature vectors, trained linear and RBF SVM classifiers, and charted prediction behavior in Jupyter Notebook.',
    technologies: ['Python', 'Scikit-learn', 'NumPy', 'Matplotlib', 'Jupyter Notebook'],
    imageUrl: '/images/project_svm_classification_1796227453732.jpg',
    githubUrl: '',
    liveDemoUrl: '',
    completionDate: '2026',
  },
  {
    id: 'sentiment-analysis-nlp',
    published: true,
    authorUid: 'initial',
    title: 'Sentiment Analysis using Python and NLP',
    category: 'NLP',
    description:
      'Natural language processing pipeline that cleans text corpora and classifies sentiment polarity.',
    problemStatement:
      'Unstructured user text contains noise, punctuation, and varied phrasing that must be normalized and vectorized before supervised classification.',
    contribution:
      'Designed the text preprocessing pipeline, built TF-IDF vector representations in Scikit-learn, trained the sentiment classifier, and plotted class distributions.',
    technologies: ['Python', 'NLP', 'Scikit-learn', 'Pandas', 'Matplotlib'],
    imageUrl: '/images/project_sentiment_nlp_1796227453930.jpg',
    githubUrl: '',
    liveDemoUrl: '',
    completionDate: '2026',
  },
];

export const INITIAL_INTERNSHIPS: InternshipItem[] = [
  {
    id: 'cognifyz-technology',
    published: true,
    authorUid: 'initial',
    role: 'Data Analytics Intern',
    organization: 'Cognifyz Technology',
    period: 'June 15, 2026 – July 14, 2026',
    type: 'Internship',
    summary:
      'Worked on structured data cleaning, exploratory querying, and analytical reporting across multi-format datasets.',
    technologies: ['Python', 'Excel', 'SQL', 'Data Analytics'],
    highlights: [
      'Queried and aggregated tabular records using SQL for structured analysis.',
      'Cleaned, profiled, and summarized datasets with Python and Excel.',
      'Produced clear analytical breakdowns to communicate recurring patterns.',
    ],
    displayOrder: 1,
  },
  {
    id: 'skillcraft-technology',
    published: true,
    authorUid: 'initial',
    role: 'Machine Learning Intern',
    organization: 'Skillcraft Technology',
    period: 'May 15, 2026 – June 14, 2026',
    type: 'Internship',
    summary:
      'Implemented foundational supervised and unsupervised machine learning workflows and model visualizations.',
    technologies: ['Python', 'Scikit-learn', 'Matplotlib'],
    highlights: [
      'Built reproducible ML training and evaluation notebooks in Python.',
      'Applied Scikit-learn algorithms for classification and clustering tasks.',
      'Created Matplotlib charts to inspect feature behavior and model outputs.',
    ],
    displayOrder: 2,
  },
];

export const INITIAL_CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'hackerrank-python',
    published: true,
    authorUid: 'initial',
    name: 'HackerRank Python Basics',
    issuer: 'HackerRank',
    completionDate: '2026',
    assetUrl: '',
    assetType: 'none',
    verificationUrl: 'https://www.hackerrank.com/skills-verification',
  },
  {
    id: 'hackerrank-java',
    published: true,
    authorUid: 'initial',
    name: 'HackerRank Java Basics',
    issuer: 'HackerRank',
    completionDate: '2026',
    assetUrl: '',
    assetType: 'none',
    verificationUrl: 'https://www.hackerrank.com/skills-verification',
  },
  {
    id: 'tata-data-analytics',
    published: true,
    authorUid: 'initial',
    name: 'Tata Data Analytics Job Simulation',
    issuer: 'Tata Group · Forage',
    completionDate: '2026',
    assetUrl: '',
    assetType: 'none',
    verificationUrl: 'https://www.theforage.com/',
  },
  {
    id: 'google-cloud-ai',
    published: true,
    authorUid: 'initial',
    name: 'Google Cloud AI Certification',
    issuer: 'Google Cloud',
    completionDate: '2026',
    assetUrl: '',
    assetType: 'none',
    verificationUrl: 'https://cloud.google.com/learn/certification',
  },
];

export const INITIAL_EDUCATION: EducationItem[] = [
  {
    id: 'btech-cse-ai',
    published: true,
    authorUid: 'initial',
    degree: 'Bachelor of Technology (B.Tech)',
    specialization: 'Computer Science and Engineering (Artificial Intelligence)',
    institution: "Vignan's Institute of Engineering for Women",
    location: 'Visakhapatnam, India',
    expectedGraduation: 'Expected Graduation: 2028',
    coursework: [
      'Data Structures & Algorithms',
      'Machine Learning Foundations',
      'Database Management Systems (SQL)',
      'Object-Oriented Programming (Java & Python)',
      'Probability & Linear Algebra',
      'Natural Language Processing',
    ],
  },
];

export const INITIAL_COURSES: CourseItem[] = [];
export const INITIAL_ACHIEVEMENTS: AchievementItem[] = [];
