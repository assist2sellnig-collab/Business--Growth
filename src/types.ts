export interface MarketIntelligenceRecord {
  id: string;
  state: string;
  lga: string;
  city: string;
  category: string;
  subcategory: string;
  operationalChallenges: string[];
  customerAcquisitionIssues: string[];
  visibilityProblems: string[];
  pricingChallenges: string[];
  trustIssues: string[];
  competitionIssues: string[];
  retentionIssues: string[];
  distributionIssues: string[];
  techGaps: string[];
  unmetNeeds: string[];
  evidenceType: 'Verified Local Evidence' | 'Customer Interview' | 'Business Owner Interview' | 'Field Observation' | 'AI Hypothesis';
  notes: string;
  dateAdded: string;
}

export interface PainPoint {
  id: string;
  title: string;
  description: string;
  categories: string[];
  customerGroups: string[];
  frequency: number; // 1-5
  severity: number; // 1-5
  financialImpact: number; // 1-5
  urgency: number; // 1-5
  willingnessToPay: number; // 1-5
  existingSolutionDissatisfaction: number; // 1-5
  totalScore: number; // out of 100
  currentSolutions: string;
  whySolutionsFail: string;
  recommendedSolution: string;
  evidenceSource: string;
  confidenceLevel: 'High' | 'Moderate' | 'Low';
  priority: 'Critical' | 'High-Priority' | 'Moderate' | 'Low-Priority';
}

export interface CustomerPersona {
  id: string;
  category: string;
  name: string;
  demographics: string;
  motivations: string[];
  buyingBehavior: string;
  purchasingObjections: string[];
  frustrations: string[];
  buyingTriggers: string[];
  priceSensitivity: 'High' | 'Medium' | 'Low';
  competitorReasons: string;
}

export interface BusinessDiagnosisItem {
  id: string;
  category: string;
  score: number; // 1-10
  bottleneckSummary: string;
  recommendedActions: string[];
}

export interface BusinessOffer {
  id: string;
  category: string;
  uvp: string;
  coreOffer: string;
  premiumOffer: string;
  entryLevelOffer: string;
  bundles: string;
  riskReversal: string;
  pricingStrategy: string;
  objectionResponses: { objection: string; response: string }[];
}

export interface MarketingAsset {
  id: string;
  title: string;
  type: 'Facebook Ad' | 'Instagram Post' | 'WhatsApp Promo' | 'TikTok Script' | 'Sales Letter' | 'Flyer Copy' | 'Landing Page' | 'Lead Magnet';
  framework: 'AIDA' | 'PAS' | 'Before-After-Bridge' | 'Problem-Solution-Benefit' | 'Story-Based';
  content: string;
  targetLanguage: 'Nigerian English' | 'Pidgin English';
  category: string;
}

export type PipelineStage = 
  | 'New Lead'
  | 'Contacted'
  | 'Interested'
  | 'Offer Sent'
  | 'Negotiation'
  | 'Won'
  | 'Lost'
  | 'Follow-up Required';

export interface CRMLead {
  id: string;
  name: string;
  businessName: string;
  phone: string;
  email: string;
  location: string;
  stage: PipelineStage;
  interest: string;
  estimatedValue: number;
  leadSource: string;
  notes: string;
  lastContactDate: string;
  nextFollowUpDate: string;
}

export interface LostOpportunity {
  id: string;
  customerName: string;
  productOrService: string;
  estimatedValue: number;
  enquiryDate: string;
  lossReason: string;
  objection: string;
  recoveryStrategy: string;
  recovered: boolean;
  actualRevenueRecovered: number;
}

export interface RetentionRecord {
  id: string;
  customerName: string;
  phone: string;
  lastPurchaseDate: string;
  totalSpent: number;
  repeatPurchaseReminderDate: string;
  loyaltyPoints: number;
  satisfactionScore: number; // 1-5
}

export interface SalesAnalytics {
  totalLeads: number;
  qualifiedLeads: number;
  totalEnquiries: number;
  offersSent: number;
  conversionRate: number; // percentage
  salesRevenue: number;
  recoveredSales: number;
  repeatCustomers: number;
  retentionRate: number; // percentage
  marketingExpenses: number;
  costPerLead: number;
  avgTransactionValue: number;
  grossProfit: number;
  netProfit: number;
}

export interface ActionPlan {
  id: string;
  timeframe: 'Immediate (24 hrs)' | '7-Day Growth Plan' | '30-Day Growth Plan' | '90-Day Strategy';
  action: string;
  whyItMatters: string;
  howToImplement: string;
  toolsRequired: string;
  estimatedCost: string;
  expectedOutcome: string;
  kpi: string;
  completed: boolean;
}

export interface AppSettings {
  selectedState: string;
  selectedLga: string;
  selectedCity: string;
  selectedCategory: string;
  selectedSubcategory: string;
  businessName: string;
  aiMode: 'Offline Intelligence' | 'Online Intelligence (Gemini)';
  geminiApiKey: string;
}
