export type SkillCategory =
  | 'all'
  | 'analytics-bi'
  | 'ml-dl'
  | 'python-dsa'
  | 'databases-devops'
  | 'fullstack';

export type ProjectCategory = 'all' | 'data-ml' | 'data-engineering' | 'fullstack';

export type CertificateCategory = 'all' | 'oracle' | 'cloud-itsm' | 'ml-analytics';

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'all'>;
  proficiency: string;
  quip: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  timeframe: string;
  teamLabel: string;
  summary: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl: string;
  architectureFlow: string[];
  impactMetric: string;
  featuredWide?: boolean;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  detail: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: Exclude<CertificateCategory, 'all'>;
  issuedDate: string;
  validUntil?: string;
  credentialId?: string;
  verifyUrl?: string;
  focus: string;
}

export interface WeatherMoodPreset {
  id: string;
  weatherLabel: string;
  cityContext: string;
  trackTitle: string;
  artist: string;
  vibeNote: string;
  bpm: number;
}

export const HARSH_PROFILE = {
  name: 'Harsh Bhadoria',
  shortName: 'HB',
  role: 'Data Analyst & Software Engineer',
  location: 'Gwalior, Madhya Pradesh, India',
  email: 'harshbhadoria6@gmail.com',
  phone: '+91 9399781973',
  phoneHref: 'tel:+919399781973',
  whatsappUrl:
    'https://wa.me/919399781973?text=Hi%20Harsh%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect.',
  githubUrl: 'https://github.com/Harshbhadoria1',
  githubHandle: '@Harshbhadoria1',
  linkedinUrl: 'https://www.linkedin.com/in/harsh-bhadoria-a4aa17328/',
  linkedinHandle: 'in/harsh-bhadoria-a4aa17328',
  photoUrl: '/assets/harsh-profile.jpg',
  resumePdfUrl: '/Harsh_Bhadoria_Resume.pdf',
  resumeHtmlUrl: '/resume.html',
  heroBios: {
    serious:
      'Results-driven Computer Science undergraduate specializing in Data Analytics and Machine Learning, with hands-on experience designing ETL pipelines, Star Schema architectures, and predictive models. Proficient in Python, SQL, Excel, and Power BI for data cleaning, data quality validation, and analytical reporting.',
    honest:
      'Somewhere between debugging 40 data-quality SQL rules, watching MLflow validation metrics climb after feature engineering, and getting Power BI dashboards crisp enough to explain itself in 10 seconds.',
    gwalior:
      'Based in Gwalior, Madhya Pradesh — combining strong foundations in Python, C++, and SQL Data Warehousing with full-stack React & Node.js product builds.',
  },
};

export const DEV_EXCUSES = [
  '“It is not overfitting; the model simply developed a deep personal attachment to the training split.”',
  '“90% of Data Science is cleaning CSVs; the remaining 10% is explaining why a join multiplied rows by 12.”',
  '“I added one surrogate key to the Star Schema and suddenly every analytical query ran in milliseconds.”',
  '“Works cleanly in my notebook — Docker just needed a little extra persuasion in production.”',
  '“Always double-check the WHERE clause before hitting Enter on a live SQL table.”',
  '“If the data quality check isolates 7 reject tables, at least you know the pipeline caught them first.”',
];

export const SKILLS_DATA: SkillItem[] = [
  {
    id: 'python',
    name: 'Python',
    category: 'python-dsa',
    proficiency: 'Scripting · Automation · Data Pipelines',
    quip: 'My daily driver for ETL workflows, ML modeling, and backend services.',
  },
  {
    id: 'mysql',
    name: 'SQL & MySQL',
    category: 'databases-devops',
    proficiency: 'Medallion ETL · Star Schema · SCD 1 & 2',
    quip: 'Writing idempotent upserts, window functions, and sub-second analytical views.',
  },
  {
    id: 'powerbi',
    name: 'Power BI',
    category: 'analytics-bi',
    proficiency: 'DAX · KPI Dashboards · Data Modeling',
    quip: 'Turning conformed star schemas into clear executive reporting.',
  },
  {
    id: 'excel',
    name: 'Microsoft Excel',
    category: 'analytics-bi',
    proficiency: 'Pivot Tables · Lookups · Data Cleaning',
    quip: 'Fast exploratory audits, cohort checks, and stakeholder-ready sheets.',
  },
  {
    id: 'pandas',
    name: 'Pandas',
    category: 'analytics-bi',
    proficiency: 'DataFrames · Wrangling · Feature Engineering',
    quip: 'Reshaping messy raw records into clean, schema-validated datasets.',
  },
  {
    id: 'numpy',
    name: 'NumPy',
    category: 'analytics-bi',
    proficiency: 'Vectorized Arrays · Numerical Computing',
    quip: 'Replacing slow Python loops with fast vectorized array math.',
  },
  {
    id: 'matplotlib',
    name: 'Matplotlib & Seaborn',
    category: 'analytics-bi',
    proficiency: 'Statistical Plots · Correlation Heatmaps',
    quip: 'Spotting outliers, distributions, and drift visually before modeling.',
  },
  {
    id: 'data-analytics',
    name: 'Data Quality & Analytics',
    category: 'analytics-bi',
    proficiency: 'IQR Outlier Rules · RFM · Cohort Retention',
    quip: 'Enforcing automated validation gates before numbers reach decisions.',
  },
  {
    id: 'ml',
    name: 'Machine Learning',
    category: 'ml-dl',
    proficiency: 'Classification · Regression · Cross-Validation',
    quip: 'Building measurable, reproducible models evaluated on held-out metrics.',
  },
  {
    id: 'xgboost',
    name: 'XGBoost & Random Forest',
    category: 'ml-dl',
    proficiency: 'Gradient Boosting · Hyperparameter Tuning',
    quip: 'Achieved 95.8% accuracy and 92.6% AUC on phishing detection.',
  },
  {
    id: 'sklearn',
    name: 'Scikit-learn',
    category: 'ml-dl',
    proficiency: 'Pipelines · KNNImputer · GridSearchCV',
    quip: 'Clean preprocessing pipelines that stay consistent from training to inference.',
  },
  {
    id: 'mlflow',
    name: 'MLflow',
    category: 'ml-dl',
    proficiency: 'Experiment Tracking · Artifact Registry',
    quip: 'Tracking parameters, F1, and AUC across 15+ structured runs.',
  },
  {
    id: 'nlp',
    name: 'NLP',
    category: 'ml-dl',
    proficiency: 'Text Processing · Tokenization · Embeddings',
    quip: 'Extracting signal from unstructured text and log records.',
  },
  {
    id: 'dl',
    name: 'Deep Learning',
    category: 'ml-dl',
    proficiency: 'Neural Networks · Gradient Optimization',
    quip: 'Layered architectures for pattern recognition and representation learning.',
  },
  {
    id: 'cpp',
    name: 'C++',
    category: 'python-dsa',
    proficiency: 'STL · Competitive Problem Solving',
    quip: 'Strong algorithmic fundamentals and clean memory discipline.',
  },
  {
    id: 'c',
    name: 'C',
    category: 'python-dsa',
    proficiency: 'Procedural Programming · Systems Basics',
    quip: 'Solid low-level foundation behind data structures and performance.',
  },
  {
    id: 'dsa',
    name: 'Data Structures & Algorithms',
    category: 'python-dsa',
    proficiency: 'Trees · Graphs · Dynamic Programming',
    quip: 'Writing predictable, time-efficient solutions under constraints.',
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'databases-devops',
    proficiency: 'ACID Transactions · CTEs · Indexing',
    quip: 'Reliable relational storage with analytical SQL Expressiveness.',
  },
  {
    id: 'mongodb',
    name: 'MongoDB Atlas',
    category: 'databases-devops',
    proficiency: 'JSON Ingestion · Schema Validation',
    quip: 'Storing 10,000+ validated network records for reproducible ML runs.',
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'databases-devops',
    proficiency: 'Containers · Reproducible Builds',
    quip: 'Keeping ML pipelines and web services consistent across environments.',
  },
  {
    id: 'git-github',
    name: 'Git & GitHub',
    category: 'databases-devops',
    proficiency: 'Version Control · CI Workflows · Releases',
    quip: 'Clean commit history, automated checks, and collaborative workflows.',
  },
  {
    id: 'react',
    name: 'React.js',
    category: 'fullstack',
    proficiency: 'Hooks · Component Architecture · TypeScript',
    quip: 'Interactive interfaces for data products and web applications.',
  },
  {
    id: 'nodejs',
    name: 'Node.js & Express.js',
    category: 'fullstack',
    proficiency: 'REST APIs · Validation · Middleware',
    quip: 'Lightweight backend APIs connecting databases and web clients.',
  },
  {
    id: 'fastapi',
    name: 'FastAPI & Flask',
    category: 'fullstack',
    proficiency: 'Python Model Serving · REST Endpoints',
    quip: 'Exposing trained Python models over fast typed APIs.',
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'netshield',
    title: 'NetShield AI – AI Phishing Detection',
    subtitle: '4-Stage Production ML Pipeline & Experiment Tracking',
    category: 'data-ml',
    timeframe: 'Oct 2026 – Dec 2026',
    teamLabel: 'Solo Build',
    summary:
      'End-to-end machine learning pipeline detecting phishing websites and malicious network traffic with MongoDB Atlas ingestion, Kolmogorov–Smirnov drift validation, and MLflow experiment tracking.',
    highlights: [
      'Architected a 4-stage production ML pipeline (ingestion, validation, transformation, training) with a custom exception-handling framework and structured logging, reducing debugging time by 40% over ad-hoc scripts.',
      'Engineered a MongoDB Atlas data layer to ingest and store 10,000+ phishing and network records as JSON documents, enabling schema-validated, reproducible training runs across environments.',
      'Tracked 15+ experiments with MLflow, achieving a best-run accuracy of 95.8%, F1 score of 93.1%, and AUC of 92.6% on held-out data—a 12% improvement over the untuned baseline via systematic feature engineering.',
    ],
    stack: ['Python', 'MLflow', 'Pandas', 'Random Forest', 'XGBoost', 'MongoDB Atlas'],
    repoUrl: 'https://github.com/Harshbhadoria1/Network_Security',
    architectureFlow: [
      'MongoDB Atlas (10K+)',
      'KS Drift & Schema Gate',
      'KNNImputer Transform',
      'XGBoost + MLflow',
    ],
    impactMetric: '95.8% Acc · 93.1% F1 · 92.6% AUC',
    featuredWide: true,
  },
  {
    id: 'olist-dw',
    title: 'E-Commerce Data Warehouse',
    subtitle: 'Medallion Architecture, Data Quality & Star Schema',
    category: 'data-engineering',
    timeframe: 'Aug 2026 – Nov 2026',
    teamLabel: 'Solo Build',
    summary:
      'End-to-end Medallion SQL Data Warehouse (Bronze, Silver, Gold) in MySQL processing 100,000+ Brazilian Olist e-commerce transactions with idempotent incremental ETL and metadata-driven data quality checks.',
    highlights: [
      'Built an end-to-end Medallion Data Warehouse in MySQL to process 100,000+ e-commerce transactions, utilizing LOAD DATA INFILE and hash-based INSERT ... ON DUPLICATE KEY UPDATE statements to guarantee 100% pipeline idempotency.',
      'Engineered a metadata-driven Data Quality (DQ) framework enforcing 40+ automated validation rules (IQR outlier detection, referential integrity), isolating anomalous data into 7 dedicated reject tables at a strict 95% accuracy threshold.',
      'Designed a performance-optimized Star Schema utilizing Slowly Changing Dimensions (SCD Types 1 and 2) and surrogate keys, enabling sub-second execution times for 13 complex analytical views, including RFM segmentation and cohort retention models.',
    ],
    stack: ['MySQL 8.0+', 'Medallion Architecture', 'Star Schema', 'SCD Types 1 & 2', 'ETL'],
    repoUrl: 'https://github.com/Harshbhadoria1/Olist_datawarehouse',
    architectureFlow: [
      'Bronze Raw Staging',
      'Silver (40+ DQ Rules)',
      'Gold Star Schema',
      '13 Analytical Views',
    ],
    impactMetric: '100K+ Txns · 40+ DQ Rules · 13 Views',
  },
  {
    id: 'planify',
    title: 'Planify — Event Management System',
    subtitle: 'Full Stack MERN Campus & Club Event Platform',
    category: 'fullstack',
    timeframe: '2025',
    teamLabel: 'Team Build',
    summary:
      'Full-stack MERN web application designed for college and club event discovery, attendee registration workflows, booking tracking, and an admin management console.',
    highlights: [
      'Built RESTful Express.js backend endpoints with Mongoose models for event creation, scheduling, and booking records.',
      'Created responsive React views for browsing upcoming club events, registration forms, and an administrative dashboard.',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    repoUrl: 'https://github.com/Harshbhadoria1/planify',
    architectureFlow: ['React UI', 'Express REST API', 'Mongoose Models', 'MongoDB Store'],
    impactMetric: 'MERN Campus Event Platform',
  },
  {
    id: 'weather-fm',
    title: 'Weather-fm',
    subtitle: 'Weather-Reactive Music Discovery App',
    category: 'fullstack',
    timeframe: 'Oct 2024',
    teamLabel: 'Solo Build',
    summary:
      'Responsive web application that fetches live city meteorological conditions and recommends curated music moods with direct Spotify listening links.',
    highlights: [
      'Mapped real-time city weather states (rain, clear skies, mist, warm afternoons) to curated music profiles.',
      'Integrated direct Spotify track links inside a responsive React interface.',
    ],
    stack: ['React.js', 'Weather API', 'JavaScript', 'Responsive CSS'],
    liveUrl: 'https://wheather-fm.vercel.app',
    repoUrl: 'https://github.com/Harshbhadoria1',
    architectureFlow: ['City Search', 'Weather API', 'Mood Matcher', 'Spotify Links'],
    impactMetric: 'Live on Vercel',
  },
];

export const CERTIFICATES_DATA: CertificateItem[] = [
  {
    id: 'servicenow-csa',
    title: 'ServiceNow Certified System Administrator (CSA)',
    issuer: 'ServiceNow',
    category: 'cloud-itsm',
    issuedDate: 'Feb 08, 2026',
    focus: 'Enterprise ITIL workflows, platform configuration, user access & service operations.',
  },
  {
    id: 'oci-data-science',
    title: 'Oracle Cloud Infrastructure 2025 Certified Data Science Professional',
    issuer: 'Oracle University',
    category: 'ml-analytics',
    issuedDate: 'Sep 08, 2025',
    validUntil: 'Sep 08, 2027',
    credentialId: '102571951OCI25DSOCP',
    focus: 'End-to-end cloud machine learning pipelines, feature engineering, and model deployment.',
  },
  {
    id: 'oracle-analytics-cloud',
    title: 'Oracle Analytics Cloud 2025 Certified Professional',
    issuer: 'Oracle University',
    category: 'ml-analytics',
    issuedDate: 'Sep 09, 2025',
    credentialId: '102576262OCIEA25OCP',
    focus: 'Enterprise BI modeling, data preparation, dashboards, and augmented analytics.',
  },
  {
    id: 'mysql-heatwave',
    title: 'MySQL HeatWave Implementation Certified Associate Rel 1',
    issuer: 'Oracle University',
    category: 'oracle',
    issuedDate: 'Sep 04, 2025',
    credentialId: '102528465MYSQLHWIMPOCA',
    focus: 'High-performance MySQL analytics, HeatWave in-memory acceleration, and lakehouse queries.',
  },
  {
    id: 'oci-genai',
    title: 'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional',
    issuer: 'Oracle University',
    category: 'oracle',
    issuedDate: 'Sep 05, 2025',
    credentialId: '102528465OCI25GAIOCP',
    focus: 'Large language models, vector retrieval workflows, and OCI cloud model hosting.',
  },
  {
    id: 'oracle-ai-vector',
    title: 'Oracle AI Vector Search Certified Professional',
    issuer: 'Oracle University',
    category: 'oracle',
    issuedDate: 'Sep 09, 2025',
    credentialId: '102583428DB23AIOCP',
    focus: 'Vector embeddings, similarity indexing, and semantic retrieval in Oracle Database 23ai.',
  },
  {
    id: 'oci-devops',
    title: 'Oracle Cloud Infrastructure 2025 Certified DevOps Professional',
    issuer: 'Oracle University',
    category: 'oracle',
    issuedDate: 'Sep 11, 2025',
    validUntil: 'Sep 11, 2027',
    credentialId: '102598493OCI25DOPOCP',
    focus: 'CI/CD automation, container pipelines, infrastructure deployment, and observability.',
  },
  {
    id: 'oci-developer',
    title: 'Oracle Cloud Infrastructure 2025 Certified Developer Professional',
    issuer: 'Oracle University',
    category: 'oracle',
    issuedDate: 'Sep 09, 2025',
    credentialId: '102576262OCID25CP',
    focus: 'Cloud-native application engineering, serverless functions, and API integrations.',
  },
  {
    id: 'oracle-apex',
    title: 'Oracle APEX Cloud Developer Certified Professional',
    issuer: 'Oracle University',
    category: 'oracle',
    issuedDate: 'Sep 11, 2025',
    credentialId: '102598493APEX24CDOCP',
    focus: 'Low-code enterprise data applications, SQL reporting, and cloud database workflows.',
  },
  {
    id: 'aws-cloud-foundations',
    title: 'AWS Academy Graduate — Cloud Foundations',
    issuer: 'AWS Academy',
    category: 'cloud-itsm',
    issuedDate: 'Mar 10, 2025',
    credentialId: '20 Hours · Credly Verified',
    verifyUrl: 'https://www.credly.com/go/HD8QWVxg',
    focus: 'Core AWS compute, storage, networking, IAM security, and cloud architecture principles.',
  },
  {
    id: 'nptel-ml',
    title: 'Machine Learning Certification',
    issuer: 'NPTEL',
    category: 'ml-analytics',
    issuedDate: 'Verified Credential',
    focus: 'Supervised and unsupervised learning, model evaluation, and statistical optimization.',
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: 'itm-gwalior',
    institution: 'ITM University, Gwalior, MP',
    degree: 'B.Tech in Computer Science & Engineering · CGPA: 7.10',
    period: 'Aug 2022 – Present',
    location: 'Gwalior, Madhya Pradesh',
    detail:
      'Specializing in Data Analytics, Machine Learning, SQL Data Warehousing, ETL pipelines, and Full Stack web engineering.',
  },
  {
    id: 'greenwood-12',
    institution: 'Greenwood Public School, Gwalior, MP',
    degree: 'Class XII (Senior Secondary – CBSE) · Score: 67.8 / 100',
    period: 'Apr 2021 – May 2022',
    location: 'Gwalior, Madhya Pradesh',
    detail:
      'Senior secondary education building analytical foundations in Mathematics, Physics, and programming logic.',
  },
  {
    id: 'greenwood-10',
    institution: 'Greenwood Public School, Gwalior, MP',
    degree: 'Class X (Secondary School – CBSE) · Score: 78.2 / 100',
    period: 'Apr 2019 – Mar 2020',
    location: 'Gwalior, Madhya Pradesh',
    detail:
      'Completed secondary education with strong fundamentals in mathematics, science, and analytical problem solving.',
  },
];

export const WEATHER_MOOD_PRESETS: WeatherMoodPreset[] = [
  {
    id: 'monsoon',
    weatherLabel: 'Monsoon Drizzle · 23°C',
    cityContext: 'Gwalior Fort at Dusk',
    trackTitle: 'Midnight Monsoon Lo-Fi',
    artist: 'Weather-fm Curated Mix',
    vibeNote: 'Warm vinyl crackle + soft synth pads for rainy window coding.',
    bpm: 78,
  },
  {
    id: 'sunshine',
    weatherLabel: 'Golden Hour · 31°C',
    cityContext: 'Phoolbagh Morning',
    trackTitle: 'Solar Sprint Synthwave',
    artist: 'Weather-fm Upbeat',
    vibeNote: 'Crisp upbeat groove when your ML pipeline passes cross-validation.',
    bpm: 118,
  },
  {
    id: 'thunder',
    weatherLabel: 'Late-Night Sprint · 19°C',
    cityContext: '2:00 AM Data Audit',
    trackTitle: 'Clean Query Bassline',
    artist: 'Weather-fm Focus',
    vibeNote: 'Steady electronic pulse for squashing ETL edge cases.',
    bpm: 128,
  },
  {
    id: 'breeze',
    weatherLabel: 'Clear Night Breeze · 21°C',
    cityContext: 'Gwalior Rooftop',
    trackTitle: 'Starlight Acoustic Echo',
    artist: 'Weather-fm Chill',
    vibeNote: 'Calm indie guitars for cleaning stubborn Pandas DataFrames.',
    bpm: 92,
  },
];
