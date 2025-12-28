import { Lead, LeadStage, LeadSource, Agent, DashboardStats, Partner } from './types';

export const MOCK_AGENTS: Agent[] = [
  { id: 'AG01', name: 'Amit Sharma', avatar: 'https://picsum.photos/100/100?random=1', leadsAssigned: 45, conversionRate: 12, avgTat: 24 },
  { id: 'AG02', name: 'Priya Singh', avatar: 'https://picsum.photos/100/100?random=2', leadsAssigned: 38, conversionRate: 18, avgTat: 18 },
  { id: 'AG03', name: 'Rahul Verma', avatar: 'https://picsum.photos/100/100?random=3', leadsAssigned: 42, conversionRate: 9, avgTat: 36 },
];

export const MOCK_PARTNERS: Partner[] = [
  { 
    id: 'P-101', 
    name: 'Apex Financial Services', 
    type: 'DSA', 
    leadsReferred: 120, 
    convertedLeads: 45, 
    businessVolume: 25000000, // 2.5 Cr
    payoutEarned: 250000, 
    status: 'Active',
    lastActive: 'Today'
  },
  { 
    id: 'P-102', 
    name: 'Rohit Consulting', 
    type: 'Connector', 
    leadsReferred: 30, 
    convertedLeads: 5, 
    businessVolume: 2000000, 
    payoutEarned: 10000, 
    status: 'Active',
    lastActive: 'Yesterday'
  },
  { 
    id: 'P-103', 
    name: 'Suresh & Co CA', 
    type: 'Referral Partner', 
    leadsReferred: 15, 
    convertedLeads: 8, 
    businessVolume: 8000000, 
    payoutEarned: 40000, 
    status: 'Inactive',
    lastActive: '5 days ago'
  },
  { 
    id: 'P-104', 
    name: 'Quick Loans Hub', 
    type: 'DSA', 
    leadsReferred: 85, 
    convertedLeads: 28, 
    businessVolume: 18000000, 
    payoutEarned: 180000, 
    status: 'Active',
    lastActive: 'Today'
  }
];

export const MOCK_LEADS: Lead[] = [
  {
    id: 'L-1001',
    customerName: 'Vikram Malhotra',
    mobile: '+91 98765 43210',
    city: 'Mumbai',
    employmentType: 'Salaried',
    source: LeadSource.CAMPAIGN,
    stage: LeadStage.NEW,
    assignedAgentId: 'AG01',
    lastActionDate: '2023-10-26',
    isEligible: true,
    maxTicketSize: 500000,
    eligibilityReason: 'Strong credit history, stable income.',
    followUps: []
  },
  {
    id: 'L-1002',
    customerName: 'Sneha Gupta',
    mobile: '+91 98765 12345',
    city: 'Delhi',
    employmentType: 'Self-Employed',
    source: LeadSource.REFERRAL,
    stage: LeadStage.DOCS_COLLECTED,
    assignedAgentId: 'AG02',
    lastActionDate: '2023-10-25',
    isEligible: true,
    maxTicketSize: 1200000,
    eligibilityReason: 'High turnover, ITR verified.',
    followUps: [
      { id: 'F1', date: '2023-10-27', type: 'Call', remarks: 'Collect property papers', completed: false }
    ]
  },
  {
    id: 'L-1003',
    customerName: 'Rajesh Kumar',
    mobile: '+91 91234 56789',
    city: 'Bangalore',
    employmentType: 'Salaried',
    source: LeadSource.SELF,
    stage: LeadStage.REJECTED,
    assignedAgentId: 'AG03',
    lastActionDate: '2023-10-24',
    isEligible: false,
    maxTicketSize: 0,
    eligibilityReason: 'Low CIBIL score (<650).',
    followUps: []
  },
  {
    id: 'L-1004',
    customerName: 'Anjali Desai',
    mobile: '+91 99887 77665',
    city: 'Pune',
    employmentType: 'Salaried',
    source: LeadSource.CAMPAIGN,
    stage: LeadStage.APPROVED,
    assignedAgentId: 'AG02',
    lastActionDate: '2023-10-26',
    isEligible: true,
    maxTicketSize: 800000,
    eligibilityReason: 'Pre-approved offer based on salary account.',
    followUps: []
  },
  {
    id: 'L-1005',
    customerName: 'Karan Mehra',
    mobile: '+91 88776 65544',
    city: 'Mumbai',
    employmentType: 'Self-Employed',
    source: LeadSource.REFERRAL,
    stage: LeadStage.CONTACTED,
    assignedAgentId: 'AG01',
    lastActionDate: '2023-10-26',
    isEligible: true,
    maxTicketSize: 2000000,
    eligibilityReason: 'Good business vintage.',
    followUps: [
        { id: 'F2', date: '2023-10-28', type: 'WhatsApp', remarks: 'Send ROI details', completed: false }
    ]
  }
];

export const MOCK_STATS: DashboardStats = {
  totalLeadsToday: 14,
  totalLeadsMtd: 342,
  applied: 215,
  approved: 85,
  rejected: 45,
  disbursedValue: 45000000 // 4.5 Cr
};

export const CHART_DATA_LEADS = [
  { name: 'Mon', leads: 40 },
  { name: 'Tue', leads: 30 },
  { name: 'Wed', leads: 55 },
  { name: 'Thu', leads: 45 },
  { name: 'Fri', leads: 60 },
  { name: 'Sat', leads: 35 },
  { name: 'Sun', leads: 20 },
];

export const CHART_DATA_APPROVAL = [
  { name: 'Week 1', rate: 65 },
  { name: 'Week 2', rate: 58 },
  { name: 'Week 3', rate: 72 },
  { name: 'Week 4', rate: 68 },
];