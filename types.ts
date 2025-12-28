
export enum LeadStage {
  NEW = 'New',
  CONTACTED = 'Contacted',
  DOCS_COLLECTED = 'Documents Collected',
  SUBMITTED = 'Submitted',
  APPROVED = 'Approved',
  REJECTED = 'Rejected'
}

export enum LeadSource {
  SELF = 'Self',
  REFERRAL = 'Referral',
  CAMPAIGN = 'Campaign'
}

export interface FollowUp {
  id: string;
  date: string;
  type: 'Call' | 'WhatsApp' | 'Email';
  remarks: string;
  completed: boolean;
}

export interface Lead {
  id: string;
  customerName: string;
  mobile: string;
  city: string;
  employmentType: 'Salaried' | 'Self-Employed';
  source: LeadSource;
  stage: LeadStage;
  assignedAgentId: string;
  lastActionDate: string;
  
  // Eligibility (Read Only for Sales)
  isEligible: boolean;
  maxTicketSize: number;
  eligibilityReason: string; // High level reason
  
  followUps: FollowUp[];
}

export interface Agent {
  id: string;
  name: string;
  avatar: string;
  leadsAssigned: number;
  conversionRate: number; // percentage
  avgTat: number; // in hours
}

export interface Partner {
  id: string;
  name: string;
  type: 'Referral Partner' | 'DSA' | 'Connector';
  leadsReferred: number;
  convertedLeads: number;
  businessVolume: number; // in Rupees
  payoutEarned: number; // in Rupees
  status: 'Active' | 'Inactive';
  lastActive: string;
}

export interface DashboardStats {
  totalLeadsToday: number;
  totalLeadsMtd: number;
  applied: number;
  approved: number;
  rejected: number;
  disbursedValue: number;
}