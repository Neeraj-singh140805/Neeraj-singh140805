export interface NetflixAnalyticalDomain {
  id: "distribution" | "ratings" | "genres" | "geography" | "releases" | "talent";
  code: string;
  title: string;
  dashboardSource: string;
  headlineMetric: string;
  headlineLabel: string;
  summary: string;
  worksheetsUsed: string[];
  verifiedPoints: string[];
}

export interface NetflixStoryStep {
  number: string;
  title: string;
  content: string;
}

export const NETFLIX_CONFIG = {
  slug: "netflix",
  name: "NETFLIX DATA INTELLIGENCE",
  tagline: "Behind the Screen. Beyond the Numbers.",
  heroHeadline: "Behind Every Title, There Is a Story.",
  heroDescription:
    "Exploring Netflix's content library through data analytics, uncovering patterns in genres, ratings, release trends, and global content distribution.",
  datasetSize: "8,778 Netflix titles",
  tableauPublicUrl:
    "https://public.tableau.com/app/profile/neeraj.singh1868/viz/Netflix_17779544198340/Dashboard",
  tableauEmbedUrl:
    "https://public.tableau.com/views/Netflix_17779544198340/Dashboard?:embed=y&:showVizHome=no&:toolbar=yes",
  coverImage: "/images/netflix.webp",
  posterWallImage: "/images/netflix/poster-wall.webp",
  emblemImage: "/images/netflix/analytics-emblem.webp",
  technologies: [
    "Tableau",
    "Data Analytics",
    "Statistical Analysis",
    "Data Visualization",
    "Exploratory Data Analysis",
    "Microsoft Excel",
  ],
  overviewKpis: [
    {
      label: "Netflix Titles Analyzed",
      numericTarget: 8778,
      suffix: "",
      decimals: 0,
      detail: "Cleaned analytical catalog",
      accent: "#E50914",
    },
    {
      label: "Movies Share",
      numericTarget: 69.6,
      suffix: "%",
      decimals: 1,
      detail: "Dominant content format across catalog",
      accent: "#FFFFFF",
    },
    {
      label: "TV Shows Share",
      numericTarget: 30.4,
      suffix: "%",
      decimals: 1,
      detail: "Serialized multi-season catalog",
      accent: "#E50914",
    },
  ],
  workbookDashboards: [
    {
      id: "cover",
      name: "Dashboard Cover",
      title: "Where Movies Meet Moments",
      subtitle: "Every Spill, Every Thrill, Only on Netflix.",
    },
    {
      id: "overview",
      name: "Content Overview Dashboard",
      title: "Deep dive into Netflix's vast content library",
      subtitle:
        "Total Titles, Movies vs TV Show Donut Chart, Release Span, Countries Covered, Content Added Over the Years, Top 10 Producing Countries, World Map by Content Count",
    },
    {
      id: "analysis",
      name: "Content Analysis Dashboard",
      title: "Deep dive into genres, ratings, and release patterns",
      subtitle:
        "Total Genres, Most Common Rating (TV-MA), Avg Movie Duration, Avg TV Seasons, Peak Release Year (2018), Content by Age Rating, Releases by Year, Top Genres",
    },
    {
      id: "talent",
      name: "Directors & Cast Intelligence Dashboard",
      title: "Who creates content and what are the top talent patterns",
      subtitle:
        "Total Directors, Total Cast Members, Most Prolific Director (Rajiv Chilaka), Most Featured Actor (Shah Rukh Khan), % Titles with Director Info, Top 15 Directors, Top Cast Members, Director Output by Country",
    },
  ],
};

export const NETFLIX_ANALYTICAL_SECTIONS: NetflixAnalyticalDomain[] = [
  {
    id: "distribution",
    code: "A",
    title: "Content Distribution",
    dashboardSource: "Content Overview DashBoard",
    headlineMetric: "69.6% vs 30.4%",
    headlineLabel: "Movies vs. TV Shows Distribution",
    summary:
      "Evaluates Netflix's overall format balance across 8,778 analyzed titles using KPI scorecards and a Movie vs. TV Show Donut Chart.",
    worksheetsUsed: [
      "Total Titles",
      "Movies",
      "TV",
      "Movie vs TV Show Donut Chart",
    ],
    verifiedPoints: [
      "Movies account for 69.6% of the analyzed catalog.",
      "TV Shows represent 30.4% of the analyzed catalog.",
      "Calculated fields (Movie %, TV %, Movie Count, TV Count, and Fixed Center KPI) power dynamic filtering across the library.",
    ],
  },
  {
    id: "ratings",
    code: "B",
    title: "Ratings Analysis",
    dashboardSource: "Content Analysis Dashboard",
    headlineMetric: "TV-MA",
    headlineLabel: "Dominant Content Rating",
    summary:
      "Examines audience classification patterns across maturity tiers to understand whether the catalog skews toward mature, teen, or family audiences.",
    worksheetsUsed: ["Most Common Rating", "Content by Age Rating"],
    verifiedPoints: [
      "TV-MA is identified as the dominant / most frequent rating on Netflix.",
      "Content by Age Rating segments the entire catalog across age classification tiers for side-by-side comparison.",
      "Dynamic dashboard filters allow slicing rating profiles across Movies and TV Shows.",
    ],
  },
  {
    id: "genres",
    code: "C",
    title: "Genre Analysis",
    dashboardSource: "Content Analysis Dashboard",
    headlineMetric: "Dramas & Comedies",
    headlineLabel: "Leading Genres",
    summary:
      "Extracts primary genre classifications from multi-label metadata (SPLIT([listed_in], ',', 1)) to reveal which categories anchor platform supply.",
    worksheetsUsed: ["Total Genres", "Top Genres", "Avg Movie Duration", "Avg TV Seasons"],
    verifiedPoints: [
      "Dramas and Comedies stand out as the leading genres across the catalog.",
      "Primary genre parsing groups titles cleanly alongside format duration metrics (Avg Movie Duration & Avg TV Seasons).",
      "Cross-filtering links genre concentration directly to release years and rating profiles.",
    ],
  },
  {
    id: "geography",
    code: "D",
    title: "Geographic Analysis",
    dashboardSource: "Content Overview & Talent Dashboards",
    headlineMetric: "Global Map",
    headlineLabel: "Country-Wise Production Footprint",
    summary:
      "Maps country-level production volume and international talent concentration across Netflix's global library.",
    worksheetsUsed: [
      "Countries Covered",
      "World Map by Content Count",
      "Top 10 Producing Countries",
      "Director Output by Country",
    ],
    verifiedPoints: [
      "World Map by Content Count visualizes global distribution across participating countries.",
      "Top 10 Producing Countries ranks the largest regional content contributors.",
      "Director Output by Country pairs geographic footprint with regional creator volume.",
    ],
  },
  {
    id: "releases",
    code: "E",
    title: "Release Trends",
    dashboardSource: "Content Overview & Analysis Dashboards",
    headlineMetric: "2018 Peak",
    headlineLabel: "Post-2015 Catalog Surge",
    summary:
      "Tracks both original title release years and catalog additions over time to uncover growth inflection points.",
    worksheetsUsed: [
      "Peak Release Year",
      "Release Span",
      "Years of Content",
      "Releases by Year (Movies vs TV Shows)",
      "Content Added Over the Years",
    ],
    verifiedPoints: [
      "Temporal analysis uncovered a massive content growth surge post-2015.",
      "2018 is highlighted as the Peak Release Year for platform titles.",
      "Releases by Year compares Movies vs. TV Shows trajectories alongside Content Added Over the Years.",
    ],
  },
  {
    id: "talent",
    code: "F",
    title: "Cast & Director Analysis",
    dashboardSource: "Directors & Cast Intelligence Dashboard",
    headlineMetric: "Rajiv Chilaka · Shah Rukh Khan",
    headlineLabel: "Most Prolific Director & Featured Actor",
    summary:
      "Audits director metadata completeness, recurring cast appearances, and annual creator onboarding.",
    worksheetsUsed: [
      "Total Directors",
      "Total Cast Members",
      "% Titles with Director Info",
      "Most Prolific Director",
      "Most Featured Actor",
      "Top 15 Directors",
      "Top Cast Members",
      "New Directors Added Per Year",
    ],
    verifiedPoints: [
      "Rajiv Chilaka is identified as the most prolific director in the catalog.",
      "Shah Rukh Khan is identified as the most featured actor.",
      "Dedicated visualizations track Top 15 Directors, Top Cast Members, New Directors Added Per Year, and % Titles with Director Info.",
    ],
  },
];

export const NETFLIX_STORYTELLING: NetflixStoryStep[] = [
  {
    number: "01",
    title: "Project Objective",
    content:
      "Transform raw Netflix catalog metadata into an interactive business intelligence experience that clarifies how Movies vs. TV Shows, maturity ratings, genres, countries, release timelines, and creative talent shape the streaming library.",
  },
  {
    number: "02",
    title: "Dataset Overview",
    content:
      "Analyzed 8,778 Netflix titles spanning fields including show_id, type (Movie / TV Show), title, director, cast, country, date_added, release_year, rating, duration, and listed_in (genres).",
  },
  {
    number: "03",
    title: "Data Cleaning & Preparation",
    content:
      "Performed data cleansing in Microsoft Excel and Tableau—handling missing director/country metadata, standardizing date_added for temporal slicing, and building calculated fields to parse primary genres, first-billed actors, movie duration in minutes, and TV season counts.",
  },
  {
    number: "04",
    title: "Analytical Methodology",
    content:
      "Applied Exploratory Data Analysis (EDA) and statistical aggregation across categorical distributions (format split, age ratings, genres), temporal patterns (release year vs. year added), geographic distribution, and director/cast frequency rankings.",
  },
  {
    number: "05",
    title: "Dashboard Development",
    content:
      "Engineered a multi-dashboard Tableau Public suite spanning Content Overview, Content Analysis, and Directors & Cast Intelligence—featuring KPI scorecards, donut charts, treemaps, geographic world maps, histograms, and interactive cross-filters.",
  },
  {
    number: "06",
    title: "Key Findings",
    content:
      "Established a 69.6% Movies vs. 30.4% TV Shows catalog distribution; pinpointed TV-MA as the dominant rating and Dramas & Comedies as leading genres; uncovered a sharp post-2015 surge peaking in 2018; and identified Rajiv Chilaka (most prolific director) and Shah Rukh Khan (featured actor).",
  },
  {
    number: "07",
    title: "Business Insights & Conclusions",
    content:
      "Demonstrates how structured visual storytelling turns sprawling catalog records into decision-ready intelligence—allowing analysts to isolate format balance, regional production concentration, rating skews, and recurring talent patterns in seconds.",
  },
];
