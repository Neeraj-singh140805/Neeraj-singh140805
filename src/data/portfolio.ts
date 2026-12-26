export interface SkillCategory {
  id: "programming" | "analytics" | "visualization" | "ml";
  label: string;
  shortLabel: string;
  tagline: string;
  accent: string;
  glow: string;
  tools: string[];
  coreCompetencies: string[];
  applications: {
    title: string;
    context: string;
  }[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: "tableau" | "python" | "analytics";
  theme: {
    accent: string;
    secondary: string;
    glow: string;
    badgeBg: string;
    surfaceTint: string;
    label: string;
  };
  image: string;
  secondaryImage?: string;
  datasetSize: string;
  tools: string[];
  description: string;
  problemSolved: string;
  keyMetrics: {
    label: string;
    value: string;
  }[];
  highlights: string[];
  liveUrl?: string;
  liveLabel?: string;
  githubUrl?: string;
}

export interface AchievementItem {
  id: string;
  kind: "achievement" | "certification";
  date: string;
  title: string;
  issuer: string;
  badge: string;
  accent: string;
  description: string;
  metadata?: { label: string; value: string }[];
  certificateUrl?: string;
}

export interface TimelineEntry {
  id: string;
  period: string;
  title: string;
  organization: string;
  location?: string;
  kind: "education" | "milestone";
  description: string;
  tags: string[];
}

export const SITE_CONFIG = {
  name: "Neeraj Singh",
  role: "Data Analyst | Aspiring Data Scientist",
  concept: "THE DATA UNIVERSE",
  tagline: "Turning Data Into Intelligence.",
  heroQuote:
    "Turning complex datasets into meaningful insights and intelligent solutions.",
  closingPhilosophy:
    "Data is not just numbers. It is intelligence waiting to be discovered.",
  portfolioUrl: "https://neeraj-singh140805.vercel.app/",
  email: "neeraj140805@gmail.com",
  github: "https://github.com/Neeraj-singh140805",
  linkedin: "https://www.linkedin.com/in/neeraj-singh-496205315/",
  tableau: "https://public.tableau.com/app/profile/neeraj.singh1868/vizzes",
  leetcode: "https://leetcode.com/u/NeerajSingh1/",
  resumeUrl: "/Neeraj-Singh-Resume.pdf",
  profileImage: "/images/profile.webp",
  emailjs: {
    publicKey: "b8LTazb5I0EmkKdrG",
    serviceId: "service_9dh7xet",
    templateId: "template_x8s1bem",
  },
};

export const ABOUT_COPY = {
  heading: "Beyond the Numbers.",
  paragraphs: [
    "I am Neeraj Singh, a Computer Science and Artificial Intelligence undergraduate at Newton School of Technology, Rishihood University.",
    "I am passionate about data analytics, statistical analysis, data visualization, and machine learning.",
    "I enjoy transforming raw datasets into meaningful insights and building analytical solutions that help understand complex problems.",
  ],
  floatingStats: [
    { label: "NASA Records Cleaned", value: "5,000+", detail: "Pandas & NumPy" },
    { label: "Zomato Deliveries Audited", value: "45,000+", detail: "Last-Mile Diagnostics" },
    { label: "Netflix Catalog Mapped", value: "8,778", detail: "Titles & Trends" },
    { label: "Future of Work KPIs", value: "20+", detail: "4-Dashboard Suite" },
  ],
};

export const TIMELINE_ITEMS: TimelineEntry[] = [
  {
    id: "btech",
    period: "2024 – 2028",
    title: "B.Tech in Computer Science & Artificial Intelligence",
    organization: "Newton School of Technology, Rishihood University",
    location: "Haryana, India",
    kind: "education",
    description:
      "Undergraduate specialization in Computer Science & AI with focused coursework and hands-on analytical projects in statistical analysis, database systems, exploratory data analysis, and machine learning fundamentals.",
    tags: ["CS & AI", "Python", "SQL", "Statistics", "ML Fundamentals"],
  },
  {
    id: "hacktoberfest-2026",
    period: "2026",
    title: "3rd Place — Hacktoberfest 2026 Hack Day (Team VAJRA)",
    organization: "Hacktoberfest Hack Day",
    kind: "milestone",
    description:
      "Collaborated in Team VAJRA to engineer a Published Package vs Source Code Integrity Analyzer, earning 3rd Place and a ₹10,000 team cash prize.",
    tags: ["Team VAJRA", "Code Integrity", "3rd Place", "₹10,000 Prize"],
  },
  {
    id: "cognizance-2026",
    period: "2026",
    title: "Appnova — Cognizance 2026",
    organization: "IIT Roorkee",
    kind: "milestone",
    description:
      "Presented a gamified personal finance prototype at IIT Roorkee's annual technical festival, translating behavioral finance concepts into an intuitive interactive experience.",
    tags: ["IIT Roorkee", "Prototype", "FinTech UX"],
  },
  {
    id: "class-xii",
    period: "2023 – 2024",
    title: "Intermediate (Class XII)",
    organization: "Green Land Convent School, Achnera Kirawali",
    location: "Agra, India",
    kind: "education",
    description:
      "Completed higher secondary education with Mathematics, Physics, and Chemistry, building quantitative problem-solving foundations.",
    tags: ["Mathematics", "Physics", "Chemistry"],
  },
  {
    id: "class-x",
    period: "2021 – 2022",
    title: "Matriculation (Class X)",
    organization: "Air Force School",
    location: "Agra, India",
    kind: "education",
    description:
      "Completed secondary schooling with early foundations in mathematics and computer science.",
    tags: ["Computer Science", "Mathematics"],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    label: "PROGRAMMING",
    shortLabel: "Programming",
    tagline: "Querying relational data stores and engineering reproducible analytical pipelines.",
    accent: "#38bdf8",
    glow: "rgba(56, 189, 248, 0.35)",
    tools: ["Python", "SQL", "PostgreSQL", "Pandas", "NumPy", "MySQL", "MongoDB", "JavaScript"],
    coreCompetencies: [
      "Data ingestion, unit standardization, and missing-value resolution",
      "Relational querying, joins, aggregations, and schema design",
      "Vectorized numerical transformations and reproducible notebooks",
    ],
    applications: [
      {
        title: "NASA Exoplanet Preprocessing",
        context: "Cleaned 5,000+ astronomical records in Python (Pandas & NumPy) to resolve inconsistent units and missing fields.",
      },
      {
        title: "Analytical Query Workflows",
        context: "Structured SQL and PostgreSQL queries for multi-dimensional aggregation and cohort segmentation.",
      },
    ],
  },
  {
    id: "analytics",
    label: "DATA ANALYTICS",
    shortLabel: "Data Analytics",
    tagline: "Isolating causal bottlenecks, observational biases, and structural signals inside raw data.",
    accent: "#2dd4bf",
    glow: "rgba(45, 212, 191, 0.35)",
    tools: ["Microsoft Excel", "Data Cleaning", "Exploratory Data Analysis", "Statistical Analysis", "Data Mining"],
    coreCompetencies: [
      "Diagnostic bottleneck detection and multi-factor segmentation",
      "Pivot-table matrix analysis and longitudinal distribution testing",
      "Excel modeling with lookup formulas, dynamic tables, and KPI auditing",
    ],
    applications: [
      {
        title: "Zomato Last-Mile Bottlenecks",
        context: "Segmented 45,000+ delivery records across traffic, weather, city tier, and order batching to uncover delay drivers.",
      },
      {
        title: "Netflix Catalog & Trend Audit",
        context: "Conducted temporal & categorical EDA across 8,778 titles to map post-2015 catalog expansion and genre concentration.",
      },
    ],
  },
  {
    id: "visualization",
    label: "VISUALIZATION",
    shortLabel: "Visualization",
    tagline: "Designing executive-grade interactive dashboards that turn dense datasets into clear decisions.",
    accent: "#06b6d4",
    glow: "rgba(6, 182, 212, 0.35)",
    tools: ["Tableau", "Dashboard Development", "Business Intelligence", "Looker Studio", "Power BI", "Matplotlib", "Seaborn"],
    coreCompetencies: [
      "Calculated fields, dynamic cross-filtering, and KPI scorecard architecture",
      "Geospatial mapping, treemaps, donut breakdowns, and multi-dashboard navigation",
      "Visual storytelling tailored for operational and strategic stakeholders",
    ],
    applications: [
      {
        title: "Future of Work 2030 Suite",
        context: "Engineered a 4-dashboard Tableau system with 20+ interactive visualizations and KPIs tracking AI adoption and skill shifts.",
      },
      {
        title: "Exoplanet Observatory in Looker Studio",
        context: "Built interactive mission timelines and detection-method comparison views for NASA Archive records.",
      },
    ],
  },
  {
    id: "ml",
    label: "MACHINE LEARNING",
    shortLabel: "Machine Learning",
    tagline: "Applying statistical modeling, pattern discovery, and AI foundations to real-world domains.",
    accent: "#818cf8",
    glow: "rgba(129, 140, 248, 0.35)",
    tools: ["Machine Learning Fundamentals", "Data Science", "Artificial Intelligence", "Scikit-learn"],
    coreCompetencies: [
      "Understanding observational bias, feature distributions, and data quality impact on models",
      "Supervised & exploratory pattern analysis on structured datasets",
      "Bridging statistical intuition with AI-era workforce and systems thinking",
    ],
    applications: [
      {
        title: "Observational Bias Detection",
        context: "Demonstrated hot-Jupiter overrepresentation in NASA exoplanet catalogs caused by telescope detection limits.",
      },
      {
        title: "CS & AI Undergraduate Research",
        context: "Building foundational ML and AI workflows at Newton School of Technology (2024–2028).",
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "netflix",
    number: "01",
    title: "NETFLIX DATA INTELLIGENCE",
    subtitle: "Behind the Screen. Beyond the Numbers.",
    category: "tableau",
    theme: {
      accent: "#E50914",
      secondary: "#ff4d5a",
      glow: "rgba(229, 9, 20, 0.32)",
      badgeBg: "rgba(229, 9, 20, 0.16)",
      surfaceTint: "linear-gradient(135deg, rgba(229, 9, 20, 0.18), rgba(8, 8, 8, 0.94))",
      label: "CINEMATIC DATA INTELLIGENCE",
    },
    image: "/images/netflix.webp",
    datasetSize: "8,778 Netflix titles",
    tools: [
      "Tableau",
      "Data Analytics",
      "Statistical Analysis",
      "Data Visualization",
      "Exploratory Data Analysis",
    ],
    description:
      "Exploring Netflix's content library through data analytics, uncovering patterns in genres, ratings, release trends, and global content distribution across 8,778 titles.",
    problemSolved:
      "Transforms an unstructured multi-country media catalog into an interactive intelligence layer for analyzing format balance, rating dominance, genre concentration, and release momentum.",
    keyMetrics: [
      { label: "Dataset Analyzed", value: "8,778 Titles" },
      { label: "Movies vs TV Shows", value: "69.6% / 30.4%" },
      { label: "Dominant Rating", value: "TV-MA" },
      { label: "Peak Release Year", value: "2018" },
    ],
    highlights: [
      "Movies vs. TV Shows distribution established at 69.6% Movies and 30.4% TV Shows.",
      "Engineered KPI cards, geographic maps, treemaps, and donut charts with dynamic cross-filtering.",
      "Pinpointed TV-MA as the dominant content rating and Dramas & Comedies as leading genres.",
      "Temporal trend analysis revealed a sharp post-2015 catalog surge peaking in 2018.",
      "Built a Directors & Cast Intelligence view identifying Rajiv Chilaka as most prolific director and Shah Rukh Khan as featured actor.",
    ],
    liveUrl:
      "https://public.tableau.com/app/profile/neeraj.singh1868/viz/Netflix_17779544198340/Dashboard",
    liveLabel: "View Live Dashboard",
  },
  {
    id: "zomato",
    number: "02",
    title: "ZOMATO DELIVERY INTELLIGENCE",
    subtitle: "Beyond Orders. Understanding Every Delivery.",
    category: "tableau",
    theme: {
      accent: "#E23744",
      secondary: "#FF8A45",
      glow: "rgba(226, 55, 68, 0.28)",
      badgeBg: "rgba(226, 55, 68, 0.14)",
      surfaceTint: "linear-gradient(135deg, rgba(226, 55, 68, 0.14), rgba(255, 138, 69, 0.08))",
      label: "OPERATIONAL LOGISTICS TELEMETRY",
    },
    image: "/images/zomato.webp",
    datasetSize: "45,000+ delivery records",
    tools: ["Tableau", "Statistical Analysis", "Business Intelligence", "Data Analytics", "Microsoft Excel"],
    description:
      "An end-to-end delivery analytics project analyzing 45,000+ delivery records to uncover operational bottlenecks, delivery-time patterns, and the impact of traffic, weather, and order types on delivery performance.",
    problemSolved:
      "Separates true operational delay drivers from surface assumptions—proving that multi-order route batching impacts fulfillment wait times far more severely than rush-hour traffic alone.",
    keyMetrics: [
      { label: "Records Audited", value: "45,000+" },
      { label: "Avg Delivery Time", value: "~26 min" },
      { label: "Avg Customer Rating", value: "4.63 / 5" },
      { label: "Metro Peak Demand", value: "77%+" },
    ],
    highlights: [
      "Tracked core SLA metrics across 45,000+ orders: ~26 min average delivery time and 4.63 average customer rating.",
      "Identified multi-order delivery route batching as the largest bottleneck—increasing delivery time by ~81% (~47 min vs. ~26 min baseline).",
      "Quantified high traffic congestion impact at ~5 minutes of added delay per order alongside weather condition segmentation.",
      "Discovered over 77% of total platform demand originates from metro cities during peak hours, while the 4 PM – 7 PM Metro window maintains the lowest delay-to-order ratio.",
      "Formulated operational recommendations around peak-window batch limits and metro rider allocation.",
    ],
    liveUrl:
      "https://public.tableau.com/app/profile/neeraj.singh1868/viz/Capstone2Dashboard_17769517459070/Dashboard4",
    liveLabel: "Open Tableau Dashboard",
  },
  {
    id: "future-of-work",
    number: "03",
    title: "FUTURE OF WORK 2030",
    subtitle: "AI Adoption, Jobs, Salaries & Skills Intelligence Suite",
    category: "tableau",
    theme: {
      accent: "#38bdf8",
      secondary: "#818cf8",
      glow: "rgba(56, 189, 248, 0.28)",
      badgeBg: "rgba(56, 189, 248, 0.14)",
      surfaceTint: "linear-gradient(135deg, rgba(56, 189, 248, 0.14), rgba(129, 140, 248, 0.1))",
      label: "AI WORKFORCE INTELLIGENCE",
    },
    image: "/images/future-work.webp",
    datasetSize: "500+ job-market records",
    tools: ["Tableau", "Excel / CSV", "Calculated Fields", "KPI Analytics", "Data Visualization"],
    description:
      "Four-dashboard Tableau intelligence suite featuring 20+ interactive visualizations and KPIs exploring how AI adoption reshapes industries, salary trajectories, automation risk, and 2030 skill demand.",
    problemSolved:
      "Synthesizes fragmented labor-market signals into a clear decision framework for students, professionals, and organizations planning reskilling and AI transition strategies.",
    keyMetrics: [
      { label: "Job Records", value: "500+" },
      { label: "Interactive Visuals", value: "20+ KPIs" },
      { label: "Leading AI Sectors", value: "Tech & Finance" },
      { label: "Highest Automation Risk", value: "Transportation" },
    ],
    highlights: [
      "Built a 4-dashboard Tableau architecture analyzing 500+ AI-era job-market records across industries.",
      "Engineered 20+ interactive visualizations and KPIs covering AI adoption, automation risk, salary trends, and workforce growth projections.",
      "Identified Technology and Finance as leading AI-driven sectors and Transportation as the highest automation-risk industry.",
      "Delivered actionable, research-backed recommendations for students, working professionals, and enterprise teams.",
    ],
    liveUrl:
      "https://public.tableau.com/app/profile/neeraj.singh1868/viz/TheFutureofWork2030AIJobsSalariesSkills/Dashboard",
    liveLabel: "Open Tableau Dashboard",
  },
  {
    id: "nasa-exoplanets",
    number: "04",
    title: "NASA EXOPLANET ANALYSIS",
    subtitle: "Discovery Trends, Detection Matrices & Observational Bias Study",
    category: "python",
    theme: {
      accent: "#22d3ee",
      secondary: "#a78bfa",
      glow: "rgba(34, 211, 238, 0.28)",
      badgeBg: "rgba(34, 211, 238, 0.14)",
      surfaceTint: "linear-gradient(135deg, rgba(34, 211, 238, 0.14), rgba(167, 139, 250, 0.1))",
      label: "ASTRONOMICAL DATA SCIENCE",
    },
    image: "/images/exoplanet-banner.webp",
    secondaryImage: "/images/exoplanet.webp",
    datasetSize: "5,000+ NASA Confirmed Exoplanets",
    tools: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Looker Studio"],
    description:
      "End-to-end exploratory data analysis and Looker Studio dashboard examining 5,000+ confirmed exoplanet records from the NASA Archive to uncover how detection methodologies shape planetary discovery.",
    problemSolved:
      "Resolves inconsistent astronomical units and missing observational fields while exposing systematic detection bias—showing how telescope capability skews the known exoplanet population.",
    keyMetrics: [
      { label: "NASA Records", value: "5,000+" },
      { label: "Detection Methods", value: "7 Methods" },
      { label: "Transit Dominance", value: "70%+ (71%+)" },
      { label: "Detected Bias", value: "Hot-Jupiters" },
    ],
    highlights: [
      "Processed and standardized 5,000+ historical NASA exoplanet records using Pandas and NumPy, resolving missing values and inconsistent units.",
      "Executed pivot-table and matrix analyses across 7 distinct planetary detection methods.",
      "Identified the 'Kepler Effect': the Transit Method accounts for 70%+ (71%+ in project analysis) of all verified detections post-2009.",
      "Built an interactive Looker Studio dashboard visualizing astronomical mission timelines, stellar properties, and discovery milestones.",
      "Uncovered systematic observational bias, visually proving the overrepresentation of 'hot-Jupiter' planets due to detection limits.",
    ],
    githubUrl:
      "https://github.com/Neeraj-singh140805/SectionC_Group09_ExoPlanets/tree/main",
    liveLabel: "Inspect GitHub Repository",
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "hacktoberfest-2026",
    kind: "achievement",
    date: "2026",
    title: "3rd Place — Hacktoberfest 2026 Hack Day",
    issuer: "Team VAJRA",
    badge: "3rd Place · ₹10,000 Cash Prize",
    accent: "#2dd4bf",
    description:
      "Developed a Published Package vs Source Code Integrity Analyzer with Team VAJRA, winning 3rd Place and a ₹10,000 team cash prize for supply-chain verification.",
    metadata: [
      { label: "Team", value: "VAJRA" },
      { label: "Project", value: "Published Package vs Source Code Integrity Analyzer" },
      { label: "Award", value: "₹10,000 Team Cash Prize" },
    ],
  },
  {
    id: "google-da",
    kind: "certification",
    date: "Certification",
    title: "Google Data Analytics Professional Certificate",
    issuer: "Google",
    badge: "Professional Certificate",
    accent: "#38bdf8",
    description:
      "Comprehensive data analytics specialization covering data cleaning, SQL querying, spreadsheet modeling, statistical exploration, and dashboard storytelling in Tableau and R/BI workflows.",
  },
  {
    id: "deloitte-forage",
    kind: "certification",
    date: "Job Simulation",
    title: "Deloitte Australia Data Analytics Job Simulation",
    issuer: "Deloitte Australia · Forage",
    badge: "Verified Credential",
    accent: "#60a5fa",
    description:
      "Completed Deloitte Australia's data analytics simulation involving structured data analysis, interactive dashboard creation in Tableau, and business insights generation using Microsoft Excel.",
    certificateUrl: "https://ibb.co/KpHnYKVK",
  },
  {
    id: "appnova-iit",
    kind: "certification",
    date: "2026",
    title: "Appnova — Cognizance 2026, IIT Roorkee",
    issuer: "IIT Roorkee",
    badge: "Technical Festival Certificate",
    accent: "#818cf8",
    description:
      "Presented a gamified personal finance prototype at Cognizance 2026, IIT Roorkee's annual technical festival.",
    certificateUrl: "https://ibb.co/DgS2j1gN",
  },
  {
    id: "ai-hackathon-nst",
    kind: "certification",
    date: "Hackathon",
    title: "AI Hackathon — Certified Participant",
    issuer: "Newton School of Technology, Rishihood University",
    badge: "Verified Certificate",
    accent: "#06b6d4",
    description:
      "Collaborated within a cross-functional team to architect AI-based solutions under rapid sprint delivery constraints.",
    certificateUrl: "https://ibb.co/DH9VXbmy",
  },
];

/**
 * Data Lab structured datasets.
 * Verified metrics come strictly from resume/repo findings.
 * Any multi-point curve or scatter distribution used for interactive exploration is
 * explicitly tagged as `isIllustrativeDistribution: true` so nothing is misrepresented.
 */
export const DATA_LAB_MODELS = {
  barDatasets: {
    zomato: {
      title: "Zomato Delivery Time & Delay Impact (Minutes)",
      provenance: "Verified Project Metrics · 45,000+ Records",
      unit: "min",
      items: [
        { label: "Baseline Avg Delivery", value: 26, color: "#2dd4bf", note: "Overall dataset average (~26 min)" },
        { label: "High Traffic Congestion", value: 31, color: "#38bdf8", note: "Baseline + ~5 min traffic congestion penalty" },
        { label: "Multi-Order Batching", value: 47, color: "#f43f5e", note: "~81% increase in delivery time (~47 min vs. ~26 min baseline)" },
      ],
    },
    netflix: {
      title: "Netflix Catalog Format & Top Mix (%)",
      provenance: "Verified Project Metrics · 8,778 Titles",
      unit: "%",
      items: [
        { label: "Movies Share", value: 69.6, color: "#e50914", note: "69.6% of 8,778 analyzed titles" },
        { label: "TV Shows Share", value: 30.4, color: "#38bdf8", note: "30.4% of 8,778 analyzed titles" },
      ],
    },
    exoplanets: {
      title: "NASA Exoplanet Detection Dominance (%)",
      provenance: "Verified Project Metrics · 5,000+ NASA Records (7 Methods)",
      unit: "%",
      items: [
        { label: "Transit Method (Post-2009)", value: 71, color: "#22d3ee", note: "70%+ / 71%+ dominance driven by Kepler Effect" },
        { label: "Other 6 Detection Methods Combined", value: 29, color: "#818cf8", note: "Radial Velocity, Imaging, Microlensing & 3 others" },
      ],
    },
  },
  trendSeries: {
    title: "Verified Milestone Trajectory Explorer",
    provenance: "Illustrative Curve Anchored to Verified Milestones (Netflix 2015–2018 Peak & Kepler Post-2009 Shift)",
    isIllustrativeDistribution: true,
    series: [
      {
        id: "netflix-growth",
        label: "Netflix Post-2015 Surge (Relative Index)",
        color: "#e50914",
        points: [
          { x: "2013", y: 22, milestone: "Pre-surge baseline (illustrative index)" },
          { x: "2014", y: 31, milestone: "Early streaming expansion (illustrative index)" },
          { x: "2015", y: 46, milestone: "Verified inflection: post-2015 growth surge begins" },
          { x: "2016", y: 68, milestone: "Rapid catalog ramp-up (illustrative index)" },
          { x: "2017", y: 86, milestone: "Pre-peak scaling (illustrative index)" },
          { x: "2018", y: 100, milestone: "Verified peak release year (2018)" },
          { x: "2019", y: 92, milestone: "High sustained volume (illustrative index)" },
        ],
      },
      {
        id: "kepler-transit",
        label: "NASA Transit Method Share Trajectory (%)",
        color: "#22d3ee",
        points: [
          { x: "2013", y: 54, milestone: "Post-2009 Kepler Transit ramp (illustrative intermediate)" },
          { x: "2014", y: 61, milestone: "Kepler catalog expansion (illustrative intermediate)" },
          { x: "2015", y: 65, milestone: "Cumulative Transit share rising (illustrative intermediate)" },
          { x: "2016", y: 68, milestone: "K2 era transit confirmations (illustrative intermediate)" },
          { x: "2017", y: 70, milestone: "Crosses verified 70%+ threshold" },
          { x: "2018", y: 71, milestone: "Verified 71%+ Transit Method share" },
          { x: "2019", y: 71, milestone: "Sustained Transit dominance across 7 methods" },
        ],
      },
    ],
  },
  scatterSample: {
    title: "Multi-Factor Delivery & Bias Explorer",
    provenance: "Illustrative Sample Distribution Reflects Verified Project Relationships (Not Raw CSV Rows)",
    isIllustrativeDistribution: true,
    points: [
      { id: "z1", domain: "Zomato", label: "Metro 4PM–7PM Single Order", x: 18, y: 21, size: 12, color: "#2dd4bf", detail: "Low delay-to-order ratio window" },
      { id: "z2", domain: "Zomato", label: "Metro Standard Order", x: 35, y: 26, size: 14, color: "#38bdf8", detail: "Verified avg ~26 min baseline" },
      { id: "z3", domain: "Zomato", label: "Peak Hour + High Traffic", x: 64, y: 31, size: 15, color: "#f59e0b", detail: "+~5 min high traffic congestion delay" },
      { id: "z4", domain: "Zomato", label: "Multi-Order Batched Route", x: 88, y: 47, size: 18, color: "#f43f5e", detail: "~47 min (~81% increase vs. ~26 min baseline)" },
      { id: "z5", domain: "Zomato", label: "Non-Metro Off-Peak", x: 24, y: 24, size: 10, color: "#2dd4bf", detail: "Lower demand density segment" },
      { id: "f1", domain: "Work2030", label: "Technology Sector", x: 86, y: 42, size: 16, color: "#38bdf8", detail: "Leading AI-driven sector" },
      { id: "f2", domain: "Work2030", label: "Finance Sector", x: 81, y: 39, size: 15, color: "#818cf8", detail: "Leading AI-driven sector" },
      { id: "f3", domain: "Work2030", label: "Transportation Sector", x: 52, y: 84, size: 17, color: "#f43f5e", detail: "Verified highest automation-risk industry" },
      { id: "n1", domain: "Exoplanet", label: "Hot-Jupiter Transit Cluster", x: 78, y: 76, size: 18, color: "#22d3ee", detail: "Overrepresented due to detection bias" },
      { id: "n2", domain: "Exoplanet", label: "Small Rocky Habitable Zone", x: 22, y: 28, size: 11, color: "#a78bfa", detail: "Harder to detect under observational limits" },
    ],
  },
  geoSegments: [
    {
      id: "metro-peak",
      region: "Indian Metro Hubs (Zomato)",
      metric: "77%+ Peak Demand",
      subMetric: "4.63 Avg Rating · Optimal Window 4–7 PM",
      coords: { x: 68, y: 48 },
      accent: "#f43f5e",
      project: "Zomato Delivery Analytics",
    },
    {
      id: "non-metro",
      region: "Non-Metro & Tier-2 Zones (Zomato)",
      metric: "<23% Demand Share",
      subMetric: "Segmented by Weather, Traffic & Order Type",
      coords: { x: 63, y: 54 },
      accent: "#f59e0b",
      project: "Zomato Delivery Analytics",
    },
    {
      id: "netflix-global",
      region: "Global Streaming Footprint (Netflix)",
      metric: "8,778 Titles Mapped",
      subMetric: "69.6% Movies · 30.4% TV Shows · TV-MA Dominant",
      coords: { x: 26, y: 40 },
      accent: "#e50914",
      project: "Netflix Data Analysis",
    },
    {
      id: "work-2030",
      region: "Global AI Workforce Markets (2030)",
      metric: "500+ Job Records · 20+ KPIs",
      subMetric: "Tech & Finance Lead AI · Transportation High Risk",
      coords: { x: 49, y: 36 },
      accent: "#38bdf8",
      project: "Future of Work 2030",
    },
    {
      id: "nasa-kepler",
      region: "NASA Exoplanet Archive (Deep Space)",
      metric: "5,000+ Confirmed Worlds",
      subMetric: "71%+ Transit Dominance Across 7 Methods",
      coords: { x: 18, y: 26 },
      accent: "#22d3ee",
      project: "NASA Exoplanet Analysis",
    },
  ],
};
