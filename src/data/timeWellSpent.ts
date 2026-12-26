export interface DailyRhythmPhase {
  id: string;
  hoursLabel: string;
  startHour: number;
  endHour: number;
  title: string;
  color: string;
  summary: string;
  dominantActivities: string[];
  verifiedHighlight: string;
}

export interface MinuteShiftItem {
  activity: string;
  deltaMinutes: number;
}

export interface DashboardChapter {
  number: string;
  title: string;
  headline: string;
  insight: string;
  image: string;
  sourceNote: string;
}

export const TIME_WELL_SPENT_CONFIG = {
  slug: "time-well-spent",
  title: "TIME WELL SPENT",
  subtitle: "1,440 Minutes. One Day. Countless Ways to Spend It.",
  workbookHeadline: "How Employed Americans Spend Their 24 Hours",
  cardQuote: "Every hour tells a story. Discover how everyday life unfolds across 24 hours.",
  tableauPublicUrl:
    "https://public.tableau.com/app/profile/neeraj.singh1868/viz/TimeWellSpent/TimeWellSpent",
  tableauEmbedUrl:
    "https://public.tableau.com/views/TimeWellSpent/TimeWellSpent?:embed=y&:showVizHome=no&:toolbar=yes",
  palette: {
    cream: "#FAF6EF",
    creamSoft: "#F3ECE0",
    navy: "#0C2340",
    lightBlue: "#5FA8D3",
    orange: "#D97724",
    gold: "#E09F3E",
  },
  dataSource: {
    agency: "U.S. Bureau of Labor Statistics (BLS)",
    survey: "American Time Use Survey (ATUS)",
    years: "2003–2025",
    comparisonPeriods: "2003–2019 vs. 2021–2025 (2020 excluded from principal comparisons)",
    exclusionNote:
      "2020 ATUS data collection was suspended from mid-March to mid-May during pandemic disruptions and is excluded from the primary period comparisons.",
    population:
      "Employed adults aged 15 and over on typical weekdays (daily rhythm, work location, and commute analyses); all people aged 15 and over across all days of the week for the long-term sleep trend.",
    datasetTables: [
      { name: "atus_person_day.csv", rows: "258,954 records", role: "Person-day weighted microdata across years & demographics" },
      { name: "atus_build_your_day.csv", rows: "65,361 records", role: "Benchmark profile slices for interactive day comparison" },
      { name: "atus_day_clock_location.csv", rows: "6,675 records", role: "Hourly paid-work share split by workplace, home, and elsewhere" },
      { name: "atus_day_clock.csv", rows: "6,603 records", role: "Hourly activity shares across 7 broad activity groups" },
      { name: "atus_time_change.csv", rows: "1,703 records", role: "Weighted weekday minute shifts between 2003–2019 and 2021–2025" },
      { name: "atus_commute_100.csv", rows: "100 units", role: "1% dot-matrix grid for weekday commuter participation" },
    ],
  },
  activityGroups: [
    { name: "Sleep", color: "#A9CCE3" },
    { name: "Work & commute", color: "#1F618D" },
    { name: "Home & family", color: "#D97724" },
    { name: "Social & leisure", color: "#F5B971" },
    { name: "Screens", color: "#34495E" },
    { name: "Daily needs", color: "#AAB7B8" },
    { name: "Other activities", color: "#D5DBDB" },
  ],
  headlineMetrics: [
    {
      label: "Daily Budget",
      value: "1,440 min",
      detail: "24 hours in every single day",
      accent: "#0C2340",
    },
    {
      label: "Sleep Gain (2003–2025)",
      value: "+28 min",
      detail: "8.57 hrs/day → 9.03 hrs/day (all ages 15+)",
      accent: "#5FA8D3",
    },
    {
      label: "Work at Home (2025)",
      value: "~1 in 4 hrs",
      detail: "24.2% of paid work hours (up from 7.3% in 2003)",
      accent: "#D97724",
    },
    {
      label: "Weekday Commuters",
      value: "71% → 58%",
      detail: "Commute per employed person fell 33.0 → 27.3 min",
      accent: "#1F618D",
    },
  ],
};

export const DAILY_RHYTHM_PHASES: DailyRhythmPhase[] = [
  {
    id: "quiet-hours",
    hoursLabel: "04–06",
    startHour: 4,
    endHour: 6,
    title: "QUIET HOURS",
    color: "#5FA8D3",
    summary:
      "Sleep still anchors the earliest hours before daily needs, household prep, and the first morning commutes begin around 05:00–06:00.",
    dominantActivities: ["Sleep", "Daily needs", "Work & commute"],
    verifiedHighlight:
      "Across 2003–2025, average daily sleep rose +28 minutes overall (8.57 to 9.03 hrs/day).",
  },
  {
    id: "morning-rush",
    hoursLabel: "07–09",
    startHour: 7,
    endHour: 9,
    title: "MORNING RUSH",
    color: "#2E86C1",
    summary:
      "Employed Americans transition rapidly from rest and daily routines into paid work and commuting across morning peak hours.",
    dominantActivities: ["Work & commute", "Daily needs", "Home & family"],
    verifiedHighlight:
      "Weekday commuting fell from 71 out of 100 employed workers (2003–2019) to 58 out of 100 (2021–2025).",
  },
  {
    id: "work-takes-over",
    hoursLabel: "10–16",
    startHour: 10,
    endHour: 16,
    title: "WORK TAKES OVER",
    color: "#0C2340",
    summary:
      "Paid work dominates the middle of the weekday—while its physical location shifted dramatically toward home offices after 2020.",
    dominantActivities: ["Work & commute", "Daily needs", "Home & family"],
    verifiedHighlight:
      "At 10 a.m., the share of employed people working from home surged from 4.2% (2003–2019) to 15.7% (2021–2025).",
  },
  {
    id: "life-after-work",
    hoursLabel: "17–21",
    startHour: 17,
    endHour: 21,
    title: "LIFE AFTER WORK",
    color: "#D97724",
    summary:
      "As work tapers off after 17:00, evening hours expand into household upkeep, family time, screen leisure, and socializing.",
    dominantActivities: ["Home & family", "Screens", "Social & leisure", "Daily needs"],
    verifiedHighlight:
      "Compared to 2003–2019, weekday games & computer leisure gained +9.7 min/day while TV & movies fell -7.7 min/day and socializing fell -7.5 min/day.",
  },
  {
    id: "back-to-rest",
    hoursLabel: "22–03",
    startHour: 22,
    endHour: 3,
    title: "BACK TO REST",
    color: "#1B4F72",
    summary:
      "Screen engagement winds down late at night as sleep returns as the overwhelming majority activity through 03:00.",
    dominantActivities: ["Sleep", "Screens"],
    verifiedHighlight:
      "On weekdays, sleep gained +23.3 minutes per day between 2003–2019 and 2021–2025—the single largest gain of any activity.",
  },
];

export const MINUTE_SHIFT_BREAKDOWN: MinuteShiftItem[] = [
  { activity: "Sleep", deltaMinutes: 23.3 },
  { activity: "Games & computer leisure", deltaMinutes: 9.7 },
  { activity: "Housework & home upkeep", deltaMinutes: 5.4 },
  { activity: "Other leisure", deltaMinutes: 3.5 },
  { activity: "Sports & exercise", deltaMinutes: 1.0 },
  { activity: "Other travel", deltaMinutes: 0.6 },
  { activity: "Unclassified", deltaMinutes: 0.0 },
  { activity: "Grooming & self-care", deltaMinutes: -1.1 },
  { activity: "Education", deltaMinutes: -1.4 },
  { activity: "Eating & drinking", deltaMinutes: -1.6 },
  { activity: "Reading", deltaMinutes: -2.2 },
  { activity: "Religion & volunteering", deltaMinutes: -2.3 },
  { activity: "Childcare & caring", deltaMinutes: -3.7 },
  { activity: "Shopping & services", deltaMinutes: -5.1 },
  { activity: "Paid work", deltaMinutes: -5.3 },
  { activity: "Commuting (work travel)", deltaMinutes: -5.7 },
  { activity: "Socializing & phone calls", deltaMinutes: -7.5 },
  { activity: "TV & movies", deltaMinutes: -7.7 },
];

export const DASHBOARD_CHAPTERS: DashboardChapter[] = [
  {
    number: "01",
    title: "Where Does the Day Go?",
    headline: "The 24-Hour Clock. Seven activity groups. One changing rhythm.",
    insight:
      "Maps the share of employed Americans engaged in each of the 7 broad activity groups across every hour from 04:00 to 03:00, with period toggles comparing 2003–2019 against 2021–2025.",
    image: "/images/time-well-spent/daily-rhythm.webp",
    sourceNote: "Weighted estimates; 2020 excluded. Source: BLS American Time Use Survey.",
  },
  {
    number: "02",
    title: "Two Long Shifts",
    headline: "Americans are sleeping more, while work is increasingly happening at home.",
    insight:
      "Daily sleep rose +28 minutes from 8.57 hours/day (2003) to 9.03 hours/day (2025). Meanwhile, paid work hours performed at home rose from 7.3% (2003) and 11.6% (pre-2020) to a 28.6% disruption peak before settling at 24.2% (~1 in 4 hours) in 2025.",
    image: "/images/time-well-spent/two-long-shifts.webp",
    sourceNote: "Sleep: all people 15+, all days. Work at home: share of paid work hours.",
  },
  {
    number: "03",
    title: "The Workplace Moved Home",
    headline: "The workday kept its shape, but the location changed.",
    insight:
      "Hourly paid-work bars reveal that the 9-to-5 shape stayed remarkably consistent, yet at 10 a.m. the share of employed people working from home more than tripled from 4.2% (2003–2019) to 15.7% (2021–2025).",
    image: "/images/time-well-spent/workplace-home.webp",
    sourceNote: "Employed respondents on weekdays; split by workplace, home, and elsewhere.",
  },
  {
    number: "04",
    title: "A Shift in the Daily Commute",
    headline: "Fewer people make the journey to work.",
    insight:
      "A 100-dot waffle chart illustrates how weekday commuting dropped from 71 out of 100 employed Americans (71.48% weighted) in 2003–2019 to 58 out of 100 (57.86% weighted) in 2021–2025.",
    image: "/images/time-well-spent/commute-shift.webp",
    sourceNote: "Each dot represents approximately 1% of employed people on weekdays.",
  },
  {
    number: "05",
    title: "Fewer Commuters, Similar Trip Length",
    headline: "Average commute per employed person fell from 33.0 to 27.3 minutes.",
    insight:
      "Among those who still commuted, average trip length barely budged (46.2 to 47.2 minutes). Because commuter participation fell from 71% to 58%, overall weekday commute dropped ~5.7 minutes (-6.3 min from fewer commuters, offset by +0.6 min from slightly longer trips).",
    image: "/images/time-well-spent/commute-decomp.webp",
    sourceNote: "Decomposition equation: Trip Length × Commuter Share = Per-Person Average.",
  },
  {
    number: "06",
    title: "Where Did the Minutes Go?",
    headline: "Sleep gained the most time. TV, movies and socializing lost time.",
    insight:
      "A diverging weekday minute-change chart tracks every single activity shift between 2003–2019 and 2021–2025—led by Sleep (+23.3 min) and Games & computer leisure (+9.7 min), while TV & movies (-7.7 min) and Socializing & phone calls (-7.5 min) declined most.",
    image: "/images/time-well-spent/minutes-shift.webp",
    sourceNote: "Average weekday changes per employed person (weighted minutes per day).",
  },
];

export function getPhaseForHour(hour: number): DailyRhythmPhase {
  const normalized = ((hour % 24) + 24) % 24;
  if (normalized >= 4 && normalized <= 6) return DAILY_RHYTHM_PHASES[0];
  if (normalized >= 7 && normalized <= 9) return DAILY_RHYTHM_PHASES[1];
  if (normalized >= 10 && normalized <= 16) return DAILY_RHYTHM_PHASES[2];
  if (normalized >= 17 && normalized <= 21) return DAILY_RHYTHM_PHASES[3];
  return DAILY_RHYTHM_PHASES[4];
}
