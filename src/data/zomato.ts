export interface ZomatoAnalyticalLens {
  id:
    | "delivery-time"
    | "traffic"
    | "weather"
    | "order-type"
    | "city"
    | "ratings";
  shortLabel: string;
  badge: string;
  title: string;
  summary: string;
  worksheetsUsed: string[];
  verifiedCallout: string;
}

export const ZOMATO_CONFIG = {
  slug: "zomato",
  title: "ZOMATO DELIVERY INTELLIGENCE",
  tagline: "BEYOND ORDERS. UNDERSTANDING EVERY DELIVERY.",
  description:
    "An end-to-end delivery analytics project analyzing 45,000+ delivery records to uncover operational bottlenecks, delivery-time patterns, and the impact of traffic, weather, and order types on delivery performance.",
  problemStatement:
    "Delivery operations are influenced by multiple interconnected factors. This project investigates how weather, traffic, location, and order types affect delivery performance and customer experience.",
  tableauPublicUrl:
    "https://public.tableau.com/app/profile/neeraj.singh1868/viz/Capstone2Dashboard_17769517459070/Dashboard4",
  tableauEmbedUrl:
    "https://public.tableau.com/views/Capstone2Dashboard_17769517459070/Dashboard4?:embed=y&:showVizHome=no&:toolbar=yes",
  coverImage: "/images/zomato.webp",
  technologies: [
    "Tableau",
    "Statistical Analysis",
    "Business Intelligence",
    "Data Analytics",
    "Microsoft Excel",
  ],
  headlineMetrics: [
    {
      label: "Delivery Records",
      value: "45,000+",
      detail: "Hyperlocal delivery transactions audited",
      accent: "#E23744",
    },
    {
      label: "Baseline vs Multi-Order",
      value: "~26m → ~47m",
      detail: "~81% increase on batched routes",
      accent: "#FF8A45",
    },
    {
      label: "Customer Rating",
      value: "4.63 / 5",
      detail: "Average delivery experience score",
      accent: "#FFFFFF",
    },
    {
      label: "Metro Peak Demand",
      value: "77%+",
      detail: "Orders from metro cities during peak hours",
      accent: "#FF8A45",
    },
  ],
  workbookViews: [
    {
      id: "hub",
      name: "Dashboard 4 (Navigation Hub)",
      title: "Executive Entry & View Router",
      sheets: "Direct routing into Business Overview, Delivery Performance, and Delivery Partner Performance.",
    },
    {
      id: "business",
      name: "Zomato Business Overview",
      title: "Demand Volume & Temporal Cadence",
      sheets:
        "Total Orders, Avg Delivery Time, Delivery Partners, Orders by Type of Order, Orders by Hour, Orders Over Time, Time of Day Segment, Orders by Day of Week, Peak Hour Orders, Orders by City Type.",
    },
    {
      id: "performance",
      name: "Zomato Delivery Performance",
      title: "Operational Bottlenecks & Environmental Impact",
      sheets:
        "Avg Delivery Time, Avg Rating, Total Orders, Festival Orders %, Delivery Time by Vehicle Type, Multiple Deliveries Impact, Traffic × Weather Heatmap, Delivery Time by Traffic Density, Delivery Time by Weather, Festival vs Non-Festival.",
    },
    {
      id: "partner",
      name: "Zomato Delivery Partner Performance",
      title: "Rider Demographics, Vehicle Condition & Ratings",
      sheets:
        "Avg Delivery Time by Age Group, Vehicle Condition Vs Average Delivery Time, Delivery Speed by Age Group, Rating Group vs Delivery Time, Average Pickup Time by City.",
    },
  ],
  methodologySteps: [
    {
      step: "01",
      title: "Data Cleaning",
      detail:
        "Standardized delivery timestamps, parsed order-hour buckets, and normalized categorical fields across city tiers, weather conditions, traffic density, vehicle types, and rating groups.",
    },
    {
      step: "02",
      title: "Exploratory Data Analysis",
      detail:
        "Audited 45,000+ delivery records across peak vs. off-peak hours (17:00–23:00 peak window), day-of-week cadence, and urban vs. non-metro order concentration.",
    },
    {
      step: "03",
      title: "Statistical Comparisons",
      detail:
        "Compared baseline fulfillment (~26 min) against multi-order route batching (~47 min) and high traffic density (+~5 min) to isolate the true primary bottleneck.",
    },
    {
      step: "04",
      title: "KPI Development",
      detail:
        "Defined calculated fields for Age Group (Under 25, 25–30, 30–35, 35+), Vehicle Condition Labels (Poor 0–1, Average 2, Good 3), Time of Day Segment, and Peak Hour Labels.",
    },
    {
      step: "05",
      title: "Tableau Dashboard Development",
      detail:
        "Constructed a 4-view interactive Tableau Public suite featuring heatmaps, multi-factor bar breakdowns, and dynamic filters across city, weather, traffic, and order type.",
    },
    {
      step: "06",
      title: "Operational Insight Generation",
      detail:
        "Translated analytical findings into concrete dispatch recommendations covering multi-order batching limits, metro peak-hour staffing, and rider/vehicle readiness.",
    },
  ],
  recommendations: [
    {
      title: "De-Bundle Multi-Order Routes During Peak Congestion",
      detail:
        "Because multi-order batching drives an ~81% surge in delivery time (~47 min vs. ~26 min baseline)—far outweighing traffic alone (~5 min)—limit stacked deliveries during high-demand peak windows.",
    },
    {
      title: "Prioritize Metro Peak-Hour Fleet Allocation",
      detail:
        "With 77%+ of total demand concentrated in metro cities during peak hours, align rider shift scheduling around the 4 PM – 7 PM Metro window that exhibits the lowest delay-to-order ratio.",
    },
    {
      title: "Monitor Vehicle Condition & Partner Dispatch Segmentation",
      detail:
        "Leverage the Delivery Partner Performance view (Vehicle Condition 0–3, Age Groups, and Average Pickup Time by City) to prevent slow-pickup bottlenecks in adverse weather or high-traffic conditions.",
    },
  ],
};

export const ZOMATO_LENSES: ZomatoAnalyticalLens[] = [
  {
    id: "delivery-time",
    shortLabel: "Delivery Time",
    badge: "~26m vs ~47m (+81%)",
    title: "Delivery-Time Comparison",
    summary:
      "Baseline fulfillment averages ~26 minutes across 45,000+ orders, whereas multi-order delivery batching pushes fulfillment to ~47 minutes—an ~81% increase.",
    worksheetsUsed: ["Avg Delivery Time", "Multiple Deliveries Impact"],
    verifiedCallout:
      "Multi-order batching (+81% delay) is a larger operational bottleneck than traffic congestion alone.",
  },
  {
    id: "traffic",
    shortLabel: "Traffic",
    badge: "+~5 min High Traffic",
    title: "Traffic & Congestion Analysis",
    summary:
      "Evaluates road traffic density tiers across the Delivery Time by Traffic Density worksheet, quantifying an added ~5-minute delay per order under high congestion.",
    worksheetsUsed: ["Delivery Time by Traffic Density", "Traffic × Weather Heatmap"],
    verifiedCallout:
      "High traffic congestion adds ~5 minutes per order compared to low-congestion baselines.",
  },
  {
    id: "weather",
    shortLabel: "Weather",
    badge: "Traffic × Weather Matrix",
    title: "Weather Impact Segmentation",
    summary:
      "Cross-segments weather conditions against road traffic density in a joint Traffic × Weather Heatmap to surface compounding fulfillment delays.",
    worksheetsUsed: ["Delivery Time by Weather", "Traffic × Weather Heatmap"],
    verifiedCallout:
      "Adverse weather compounds road traffic density delays across hyperlocal routes.",
  },
  {
    id: "order-type",
    shortLabel: "Order Type",
    badge: "Batch & Festival Splits",
    title: "Order-Type & Batching Analysis",
    summary:
      "Examines order-type distribution, single vs. multi-order route batching, and Festival vs. Non-Festival demand surges across the Business Overview and Delivery Performance views.",
    worksheetsUsed: [
      "Orders by Type of Order",
      "Multiple Deliveries Impact",
      "Festival vs Non-Festival",
    ],
    verifiedCallout:
      "Dynamic filters isolate order type and festival spikes directly against SLA fulfillment.",
  },
  {
    id: "city",
    shortLabel: "City Demand",
    badge: "77%+ Metro Peak Share",
    title: "City-Wise Order Distribution",
    summary:
      "Segments orders by city tier and pickup location, revealing that 77%+ of total platform demand originates in metro cities during peak hours while 4 PM – 7 PM Metro shows the lowest delay-to-order ratio.",
    worksheetsUsed: [
      "Orders by City Type",
      "Avg Delivery Time by City",
      "Average Pickup Time by City",
    ],
    verifiedCallout:
      "77%+ of platform demand originates from metro cities during peak hours.",
  },
  {
    id: "ratings",
    shortLabel: "Ratings",
    badge: "4.63 Avg Customer Rating",
    title: "Customer Ratings & Partner Speed",
    summary:
      "Tracks average customer satisfaction (4.63) alongside Rating Group vs. Delivery Time, rider age groups, and vehicle condition scores.",
    worksheetsUsed: [
      "Avg Rating",
      "Rating Group vs Delivery Time",
      "Vehicle Condition Vs Average Delivery Time",
    ],
    verifiedCallout:
      "Maintains a 4.63 average customer rating while exposing how delivery duration impacts rating tiers.",
  },
];
