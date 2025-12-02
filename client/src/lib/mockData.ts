export interface Campaign {
  id: string;
  name: string;
  type: "Lead Generation" | "Brand Awareness" | "Sales" | "Traffic";
  status: "Active" | "Paused" | "Draft" | "Completed";
  platform: ("Facebook" | "Google" | "LinkedIn")[];
  budget: number;
  spent: number;
  startDate: string;
  endDate: string;
  ctr: number;
  conversions: number;
  roi: number;
  region: string[];
}

export const MOCK_CAMPAIGNS: Campaign[] = [
  {
    id: "CMP-2024-001",
    name: "Q4 SaaS Growth Initiative",
    type: "Lead Generation",
    status: "Active",
    platform: ["LinkedIn", "Google"],
    budget: 50000,
    spent: 12500,
    startDate: "2024-10-01",
    endDate: "2024-12-31",
    ctr: 2.4,
    conversions: 145,
    roi: 320,
    region: ["North America", "Europe"],
  },
  {
    id: "CMP-2024-002",
    name: "Brand Awareness - APAC",
    type: "Brand Awareness",
    status: "Active",
    platform: ["Facebook", "Google"],
    budget: 25000,
    spent: 8200,
    startDate: "2024-11-15",
    endDate: "2025-01-30",
    ctr: 1.8,
    conversions: 0, // Awareness campaign
    roi: 150,
    region: ["APAC"],
  },
  {
    id: "CMP-2024-003",
    name: "Retargeting - Cart Abandonment",
    type: "Sales",
    status: "Paused",
    platform: ["Facebook", "Google"],
    budget: 10000,
    spent: 4500,
    startDate: "2024-09-01",
    endDate: "2024-12-01",
    ctr: 3.1,
    conversions: 89,
    roi: 450,
    region: ["Global"],
  },
  {
    id: "CMP-2024-004",
    name: "Enterprise Webinar Series",
    type: "Lead Generation",
    status: "Draft",
    platform: ["LinkedIn"],
    budget: 15000,
    spent: 0,
    startDate: "2025-01-10",
    endDate: "2025-02-28",
    ctr: 0,
    conversions: 0,
    roi: 0,
    region: ["North America"],
  },
];

export interface Insight {
  id: string;
  type: "optimization" | "warning" | "success";
  title: string;
  description: string;
  impact: "High" | "Medium" | "Low";
  metric?: string;
}

export const MOCK_INSIGHTS: Insight[] = [
  {
    id: "INS-001",
    type: "optimization",
    title: "Budget Reallocation Opportunity",
    description: "LinkedIn allows for 15% lower CPC on weekends. Shift budget from Facebook to maximize B2B reach.",
    impact: "High",
    metric: "+12% ROI",
  },
  {
    id: "INS-002",
    type: "warning",
    title: "Creative Fatigue Detected",
    description: "'Hero Image V2' CTR has dropped by 25% over the last 3 days. Refresh creative assets.",
    impact: "Medium",
    metric: "-25% CTR",
  },
  {
    id: "INS-003",
    type: "success",
    title: "Audience Match Success",
    description: "Lookalike Audience (Top 5% Purchasers) is outperforming baseline by 2.5x.",
    impact: "High",
    metric: "2.5x Conv.",
  },
];

export const PERFORMANCE_DATA = [
  { date: "Nov 01", spend: 1200, conversions: 45, impressions: 15000 },
  { date: "Nov 05", spend: 1350, conversions: 52, impressions: 18000 },
  { date: "Nov 10", spend: 1100, conversions: 38, impressions: 12000 },
  { date: "Nov 15", spend: 1600, conversions: 65, impressions: 22000 },
  { date: "Nov 20", spend: 1900, conversions: 78, impressions: 25000 },
  { date: "Nov 25", spend: 1750, conversions: 70, impressions: 23000 },
  { date: "Nov 30", spend: 2100, conversions: 95, impressions: 28000 },
];
