export interface FutureOfWorkLens {
  id:
    | "ai-adoption"
    | "salaries"
    | "skills"
    | "transformation"
    | "opportunities"
    | "vulnerability";
  code: string;
  shortLabel: string;
  badge: string;
  title: string;
  summary: string;
  worksheetsUsed: string[];
  verifiedCallout: string;
}

export interface FutureOfWorkChapter {
  number: string;
  title: string;
  content: string;
}

export const FUTURE_OF_WORK_CONFIG = {
  slug: "future-of-work",
  title: "FUTURE OF WORK 2030",
  tagline: "DECODING THE FUTURE OF JOBS, AI & SKILLS.",
  description:
    "An interactive workforce analytics project exploring how artificial intelligence is transforming industries, reshaping job markets, influencing salaries, and changing the skills required for the future workforce.",
  overviewPrompt:
    "How will artificial intelligence reshape the global workforce by 2030? This project explores job-market trends, salary patterns, AI adoption, and evolving skill requirements to understand the opportunities and challenges facing future workers.",
  tableauPublicUrl:
    "https://public.tableau.com/app/profile/neeraj.singh1868/viz/TheFutureofWork2030AIJobsSalariesSkills/Dashboard",
  tableauEmbedUrl:
    "https://public.tableau.com/views/TheFutureofWork2030AIJobsSalariesSkills/Dashboard?:embed=y&:showVizHome=no&:toolbar=yes",
  coverImage: "/images/future-work.webp",
  technologies: [
    "Tableau",
    "Data Analytics",
    "Business Intelligence",
    "Data Visualization",
    "Statistical Analysis",
    "Workforce Analytics",
  ],
  datasetFacts: {
    totalRecords: "500 (500+ job-market records)",
    industries: "10 industries",
    companySizes: "3 company sizes",
    aiAdoptionLevels: "High, Medium, Low",
    automationRiskLevels: "High, Medium, Low",
    researchQuestions: [
      "Which industries are leading AI adoption?",
      "Which jobs face the highest automation risk?",
      "What skills will be most valuable by 2030?",
      "Which industries offer the highest salaries?",
      "How does AI adoption affect job growth?",
    ],
  },
  headlineMetrics: [
    {
      label: "Dataset & Visuals",
      value: "500+ · 20+ KPIs",
      detail: "10 industries · 4 analytical dashboards",
      accent: "#27D9E8",
    },
    {
      label: "High AI Adoption",
      value: "29.4%",
      detail: "Share of all analyzed roles",
      accent: "#2678FF",
    },
    {
      label: "High-Risk Roles",
      value: "34.0%",
      detail: "Transportation riskiest at 48.7% high risk",
      accent: "#8067FF",
    },
    {
      label: "Top Role & Sector",
      value: "~$96K / ~$94K",
      detail: "Ops Manager (~$96K) · Finance (~$94K)",
      accent: "#FFFFFF",
    },
  ],
  workbookViews: [
    {
      id: "overview",
      name: "Dashboard 1 · AI & Future of Work Overview",
      sheets:
        "Total Jobs, Average Salary, Remote Friendly Jobs % (50%+), High AI Adoption Jobs % (29.4%), AI Adoption Distribution, Work Mode Distribution by Company Size, AI Adoption Level by Industry, Remote-Friendly Rate by AI Adoption.",
    },
    {
      id: "risk",
      name: "Dashboard 2 · Job Risk & Growth Analysis",
      sheets:
        "High Risk Jobs (34.0%), Low Risk Jobs (33.4%), Average Growth, Riskiest Sector (Transportation 48.7% High Risk), Industry Growth Projection, Automation Risk by Industry, Industry Opportunity Matrix, Top Skills in High Growth Jobs.",
    },
    {
      id: "salary",
      name: "Dashboard 3 · Salary & Skills Insights",
      sheets:
        "Highest Paying Role (Operations Manager ~$96K), Highest Salary Industry (Finance ~$94K), Most In-Demand Skill (Python), Average Salary by Industry, Top Skills by Salary, Skills Demand Heatmap, Salary Distribution by AI Adoption.",
    },
    {
      id: "insights",
      name: "Dashboard 4 · Key Insights & Recommendations",
      sheets:
        "Synthesizes AI Adoption, Risk & Growth, Salary & Skills findings plus tailored workforce recommendations for Students, Professionals, and Businesses.",
    },
  ],
  recommendationsByAudience: [
    {
      audience: "For Students",
      items: [
        "Learn Python & Data Analysis",
        "Build AI-assisted workflows",
        "Develop communication & project management skills",
      ],
    },
    {
      audience: "For Professionals",
      items: [
        "Upskill in AI tools and automation",
        "Focus on high-growth industries",
        "Combine domain knowledge with AI skills",
      ],
    },
    {
      audience: "For Businesses",
      items: [
        "Invest in employee reskilling",
        "Adopt AI strategically rather than replacing workers",
        "Prioritize human-AI collaboration",
      ],
    },
  ],
};

export const FUTURE_OF_WORK_LENSES: FutureOfWorkLens[] = [
  {
    id: "ai-adoption",
    code: "A",
    shortLabel: "AI Adoption",
    badge: "29.4% High AI Roles",
    title: "AI Adoption Across Industries",
    summary:
      "Evaluates AI adoption tiers (High, Medium, Low) across 10 industries and 3 company sizes—confirming that High AI adoption jobs account for 29.4% of all analyzed roles.",
    worksheetsUsed: [
      "High AI Adoption Jobs %",
      "AI Adoption Distribution",
      "AI Adoption level by Industry",
    ],
    verifiedCallout:
      "29.4% of all analyzed roles already operate at a High AI adoption level.",
  },
  {
    id: "salaries",
    code: "B",
    shortLabel: "Salaries",
    badge: "~$96K Role · ~$94K Sector",
    title: "Salary & Compensation Trends",
    summary:
      "Compares average salaries across roles, industries, and AI adoption tiers—identifying Operations Manager (~$96K) as the highest-paying role and Finance (~$94K) as the highest-paying industry.",
    worksheetsUsed: [
      "Highest Paying Role",
      "Highest Salary Industry",
      "Average Salary by Industry",
      "Salary Distribution by AI Adoption",
    ],
    verifiedCallout:
      "Operations Manager (~$96K) and Finance (~$94K) lead overall compensation benchmarks.",
  },
  {
    id: "skills",
    code: "C",
    shortLabel: "Future Skills",
    badge: "Python #1 Skill",
    title: "Future Skills Demand",
    summary:
      "Maps skill frequency and salary linkage via the Skills Demand Heatmap and Top Skills by Salary—confirming Python as the most in-demand skill alongside JavaScript, Machine Learning, Cybersecurity, and Data Analysis.",
    worksheetsUsed: [
      "Most In-Demand Skill",
      "Top Skills by Salary",
      "Skills Demand Heatmap",
      "Top Skills in High Growth Jobs",
    ],
    verifiedCallout:
      "Python leads demand, with JavaScript, Machine Learning, Cybersecurity, and Data Analysis highly valued.",
  },
  {
    id: "transformation",
    code: "D",
    shortLabel: "Workforce",
    badge: "50%+ Remote-Friendly",
    title: "Workforce Transformation",
    summary:
      "Analyzes work mode flexibility across company sizes and AI adoption levels, revealing that remote-friendly opportunities exceed 50% of all analyzed jobs.",
    worksheetsUsed: [
      "Remote Friendly Jobs %",
      "Remote-Friendly Rate by Company Size",
      "Remote-Friendly Rate by AI Adoption",
    ],
    verifiedCallout:
      "Remote-friendly opportunities exceed 50% of total analyzed roles across company sizes.",
  },
  {
    id: "opportunities",
    code: "E",
    shortLabel: "Opportunities",
    badge: "Tech & Finance Lead",
    title: "Industry-Level Opportunities",
    summary:
      "Plots Risk vs. Growth across all 10 industries in an Industry Opportunity Matrix—confirming Technology and Finance maintain strong growth despite automation pressure.",
    worksheetsUsed: [
      "Industry Growth Projection",
      "Risk vs Growth Matrix",
      "Jobs by industry",
    ],
    verifiedCallout:
      "Technology and Finance maintain strong projected growth despite broader automation pressure.",
  },
  {
    id: "vulnerability",
    code: "F",
    shortLabel: "Automation Risk",
    badge: "34.0% High Risk · 48.7% Transport",
    title: "Automation Vulnerability",
    summary:
      "Quantifies role exposure across High (34.0%) and Low (33.4%) automation risk tiers—isolating Transportation as the most vulnerable sector with 48.7% high-risk roles.",
    worksheetsUsed: [
      "High Risk Jobs",
      "Low Risk Jobs",
      "Riskiest sector",
      "Automation Risk by Industry",
    ],
    verifiedCallout:
      "High-risk jobs represent 34.0% of all positions; Transportation is most vulnerable at 48.7% high risk.",
  },
];

export const FUTURE_OF_WORK_CHAPTERS: FutureOfWorkChapter[] = [
  {
    number: "01",
    title: "Project Objective",
    content:
      "Investigate five core workforce questions for 2030: which industries lead AI adoption, which jobs face the highest automation risk, which skills will be most valuable, which industries offer the highest salaries, and how AI adoption interacts with job growth.",
  },
  {
    number: "02",
    title: "Dataset Overview",
    content:
      "Examines 500+ job-market records spanning 10 industries, 3 company sizes, AI adoption levels (High, Medium, Low), automation risk tiers (High, Medium, Low), job growth projections (Growth, Stable, Decline), remote-friendly status, required skills, and USD salaries.",
  },
  {
    number: "03",
    title: "Data Cleaning & Preparation",
    content:
      "Standardized categorical dimensions and engineered calculated fields in Tableau including Remote_Flag, AI_Weighted_Role, Growth Score (1–3), Risk Score (1–3), High Risk %, and fixed role-level salary aggregations.",
  },
  {
    number: "04",
    title: "Exploratory Data Analysis",
    content:
      "Cross-tabulated AI adoption, remote work rates, and automation risk across all 10 industries and 3 company sizes to reveal structural differences between high-tech and traditional sectors.",
  },
  {
    number: "05",
    title: "Industry & Salary Analysis",
    content:
      "Benchmarked compensation across roles and sectors—identifying Operations Manager (~$96K) as the highest-paying role and Finance (~$94K) as the highest-paying average industry.",
  },
  {
    number: "06",
    title: "AI Adoption & Automation Trends",
    content:
      "Established that High AI adoption accounts for 29.4% of roles and remote-friendly roles exceed 50%, while High automation-risk roles represent 34.0% of positions (versus 33.4% Low-risk) and Transportation faces 48.7% high-risk exposure.",
  },
  {
    number: "07",
    title: "Future Skills Analysis",
    content:
      "Ranked technical and analytical capabilities via the Skills Demand Heatmap and Top Skills in High Growth Jobs—highlighting Python as the #1 in-demand skill alongside JavaScript, Machine Learning, Cybersecurity, and Data Analysis.",
  },
  {
    number: "08",
    title: "Key Findings & Recommendations",
    content:
      "Synthesized findings into dedicated 2030 action plans for Students (Python, Data Analysis, AI workflows), Professionals (AI upskilling in high-growth sectors), and Businesses (employee reskilling and human-AI collaboration).",
  },
];
