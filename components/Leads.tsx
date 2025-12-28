import React, { useState } from 'react';
import { MOCK_LEADS, MOCK_AGENTS } from '../constants';
import { Lead, LeadStage, LeadSource } from '../types';
import { Search, Filter, Phone, MessageCircle, Calendar, ChevronLeft, Lock, Info, Wand2, X, Upload, FileText, Plus, Download, UserPlus, Save } from 'lucide-react';
import { generateFollowUpScript, analyzeLeadRisk } from '../services/geminiService';

const StatusBadge = ({ stage }: { stage: string }) => {
  const colors: Record<string, string> = {
    [LeadStage.NEW]: 'bg-blue-100 text-blue-700',
    [LeadStage.CONTACTED]: 'bg-yellow-100 text-yellow-700',
    [LeadStage.DOCS_COLLECTED]: 'bg-purple-100 text-purple-700',
    [LeadStage.SUBMITTED]: 'bg-indigo-100 text-indigo-700',
    [LeadStage.APPROVED]: 'bg-green-100 text-green-700',
    [LeadStage.REJECTED]: 'bg-red-100 text-red-700',
  };
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${colors[stage] || 'bg-gray-100 text-gray-700'}`}>
      {stage}
    </span>
  );
};

interface LeadsProps {
  // Empty props as we use mock data
}

const Leads: React.FC<LeadsProps> = () => {
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [activeTab, setActiveTab] = useState<'list' | 'add' | 'bulk'>('list');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Filters
  const [filterAgent, setFilterAgent] = useState('');
  const [filterStage, setFilterStage] = useState('');

  const [aiScript, setAiScript] = useState<string>('');
  const [aiAnalysis, setAiAnalysis] = useState<string>('');
  const [loadingAi, setLoadingAi] = useState(false);
  const [loadingAnalysis, setLoadingAnalysis] = useState(false);
  const [showScheduler, setShowScheduler] = useState(false);
  const [scheduleDate, setScheduleDate] = useState('');

  // Form State for New Lead
  const [newLead, setNewLead] = useState({
    customerName: '',
    mobile: '',
    city: '',
    employmentType: 'Salaried',
    source: LeadSource.SELF,
    assignedAgentId: ''
  });

  const filteredLeads = MOCK_LEADS.filter(lead => {
    const matchesSearch = lead.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lead.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesAgent = filterAgent ? lead.assignedAgentId === filterAgent : true;
    const matchesStage = filterStage ? lead.stage === filterStage : true;

    return matchesSearch && matchesAgent && matchesStage;
  });

  const handleGenerateScript = async (lead: Lead, tone: 'professional' | 'urgent' | 'friendly') => {
    setLoadingAi(true);
    setAiScript('');
    const script = await generateFollowUpScript(lead, tone);
    setAiScript(script);
    setLoadingAi(false);
  };

  const handleAnalyzeRisk = async (lead: Lead) => {
    setLoadingAnalysis(true);
    const analysis = await analyzeLeadRisk(lead);
    setAiAnalysis(analysis);
    setLoadingAnalysis(false);
  }

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Lead "${newLead.customerName}" added successfully!`);
    setNewLead({
        customerName: '',
        mobile: '',
        city: '',
        employmentType: 'Salaried',
        source: LeadSource.SELF,
        assignedAgentId: ''
    });
    setActiveTab('list');
  };

  const handleBulkUpload = () => {
    alert("Bulk upload processed successfully. 25 leads added.");
    setActiveTab('list');
  };

  // View: Lead List (with Tabs)
  if (!selectedLead) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Lead Management</h2>
            <p className="text-slate-500">Track and manage ground execution.</p>
          </div>
          
          {/* Tab Navigation */}
          <div className="bg-white p-1 rounded-lg border border-slate-200 flex shadow-sm w-full sm:w-auto">
             <button 
                onClick={() => setActiveTab('list')}
                className={`flex-1 sm:flex-none px-4 py-2 text-sm font-medium rounded-md transition-all ${activeTab === 'list' ? 'bg-blue-50 text-blue-700 shadow-sm' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'}`}
             >
                All Leads
             </button>
             <button 
                onClick={() => setActiveTab('add')}
                className={`flex-1 sm:flex-none px-4 py-2 text-sm font-medium rounded-md transition-all ${activeTab === 'add' ? 'bg-blue-50 text-blue-700 shadow-sm' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'}`}
             >
                Add New
             </button>
             <button 
                onClick={() => setActiveTab('bulk')}
                className={`flex-1 sm:flex-none px-4 py-2 text-sm font-medium rounded-md transition-all ${activeTab === 'bulk' ? 'bg-blue-50 text-blue-700 shadow-sm' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'}`}
             >
                Bulk Upload
             </button>
          </div>
        </div>

        {/* Tab Content: List View */}
        {activeTab === 'list' && (
            <div className="space-y-4">
                <div className="flex flex-col lg:flex-row gap-3">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input 
                            type="text" 
                            placeholder="Search leads..." 
                            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    
                    <div className="flex gap-2 w-full lg:w-auto overflow-x-auto pb-1 lg:pb-0">
                        {/* Filter by Agent */}
                        <select 
                            aria-label="Filter by Agent"
                            value={filterAgent}
                            onChange={(e) => setFilterAgent(e.target.value)}
                            className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm min-w-[150px]"
                        >
                            <option value="">All Agents</option>
                            {MOCK_AGENTS.map(agent => (
                                <option key={agent.id} value={agent.id}>{agent.name}</option>
                            ))}
                        </select>

                        {/* Filter by Stage */}
                        <select 
                            aria-label="Filter by Stage"
                            value={filterStage}
                            onChange={(e) => setFilterStage(e.target.value)}
                            className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm min-w-[150px]"
                        >
                            <option value="">All Stages</option>
                            {Object.values(LeadStage).map(stage => (
                                <option key={stage} value={stage}>{stage}</option>
                            ))}
                        </select>

                        <button 
                          onClick={() => {setFilterAgent(''); setFilterStage(''); setSearchTerm('')}}
                          className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 shadow-sm"
                          title="Clear Filters"
                        >
                            <Filter className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500 font-semibold tracking-wider">
                            <th className="px-6 py-4">Lead ID</th>
                            <th className="px-6 py-4">Customer</th>
                            <th className="px-6 py-4">Source</th>
                            <th className="px-6 py-4">Stage</th>
                            <th className="px-6 py-4">Assigned Agent</th>
                            <th className="px-6 py-4">Last Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredLeads.map((lead) => {
                            const agent = MOCK_AGENTS.find(a => a.id === lead.assignedAgentId);
                            return (
                                <tr 
                                key={lead.id} 
                                onClick={() => {
                                    setSelectedLead(lead);
                                    setShowScheduler(false);
                                }}
                                className="hover:bg-blue-50/50 cursor-pointer transition-colors"
                                >
                                <td className="px-6 py-4 text-sm font-medium text-blue-600">{lead.id}</td>
                                <td className="px-6 py-4">
                                    <div className="text-sm font-medium text-slate-900">{lead.customerName}</div>
                                    <div className="text-xs text-slate-500">{lead.mobile}</div>
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-600">{lead.source}</td>
                                <td className="px-6 py-4">
                                    <StatusBadge stage={lead.stage} />
                                </td>
                                <td className="px-6 py-4">
                                    {agent ? (
                                        <div className="flex items-center gap-2">
                                            <img src={agent.avatar} alt={agent.name} className="w-6 h-6 rounded-full" />
                                            <span className="text-sm text-slate-700">{agent.name}</span>
                                        </div>
                                    ) : <span className="text-sm text-slate-400">Unassigned</span>}
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-500">{lead.lastActionDate}</td>
                                </tr>
                            );
                            })}
                        </tbody>
                        </table>
                    </div>
                    {filteredLeads.length === 0 && (
                        <div className="p-12 text-center text-slate-500">
                           <Search className="w-10 h-10 mx-auto text-slate-300 mb-3" />
                           <p>No leads found matching your criteria.</p>
                           <button 
                             onClick={() => {setFilterAgent(''); setFilterStage(''); setSearchTerm('')}}
                             className="text-blue-600 text-sm mt-2 hover:underline"
                           >
                             Clear all filters
                           </button>
                        </div>
                    )}
                </div>
            </div>
        )}

        {/* Tab Content: Add New Lead */}
        {activeTab === 'add' && (
            <div className="max-w-3xl mx-auto">
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
                        <UserPlus className="w-5 h-5 text-blue-600" />
                        <h3 className="font-semibold text-slate-800">New Lead Details</h3>
                    </div>
                    <form onSubmit={handleAddSubmit} className="p-6 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-slate-700">Customer Name</label>
                                <input 
                                    type="text" 
                                    required
                                    value={newLead.customerName}
                                    onChange={(e) => setNewLead({...newLead, customerName: e.target.value})}
                                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="e.g. Rahul Sharma"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-slate-700">Mobile Number</label>
                                <input 
                                    type="tel" 
                                    required
                                    value={newLead.mobile}
                                    onChange={(e) => setNewLead({...newLead, mobile: e.target.value})}
                                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="+91 98765 00000"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-slate-700">City</label>
                                <input 
                                    type="text" 
                                    required
                                    value={newLead.city}
                                    onChange={(e) => setNewLead({...newLead, city: e.target.value})}
                                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="e.g. Mumbai"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-slate-700">Employment Type</label>
                                <select 
                                    value={newLead.employmentType}
                                    onChange={(e) => setNewLead({...newLead, employmentType: e.target.value})}
                                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                                >
                                    <option value="Salaried">Salaried</option>
                                    <option value="Self-Employed">Self-Employed</option>
                                </select>
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-slate-700">Source</label>
                                <select 
                                    value={newLead.source}
                                    onChange={(e) => setNewLead({...newLead, source: e.target.value as any})}
                                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                                >
                                    <option value={LeadSource.SELF}>Self Sourced</option>
                                    <option value={LeadSource.REFERRAL}>Referral</option>
                                    <option value={LeadSource.CAMPAIGN}>Campaign</option>
                                </select>
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-slate-700">Assign To (Optional)</label>
                                <select 
                                    value={newLead.assignedAgentId}
                                    onChange={(e) => setNewLead({...newLead, assignedAgentId: e.target.value})}
                                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                                >
                                    <option value="">-- Keep Unassigned --</option>
                                    {MOCK_AGENTS.map(agent => (
                                        <option key={agent.id} value={agent.id}>{agent.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <div className="pt-4 flex gap-3">
                            <button 
                                type="submit" 
                                className="px-6 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                            >
                                <Save className="w-4 h-4" /> Save Lead
                            </button>
                            <button 
                                type="button" 
                                onClick={() => setActiveTab('list')}
                                className="px-6 py-2.5 bg-white border border-slate-200 text-slate-700 font-medium rounded-lg hover:bg-slate-50 transition-colors"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        )}

        {/* Tab Content: Bulk Upload */}
        {activeTab === 'bulk' && (
            <div className="max-w-3xl mx-auto space-y-6">
                <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 text-center">
                    <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Upload className="w-8 h-8 text-blue-500" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">Upload Leads CSV</h3>
                    <p className="text-slate-500 mt-2 max-w-md mx-auto">
                        Drag and drop your CSV file here, or click to browse. Max file size: 5MB.
                    </p>
                    
                    <div className="mt-8 border-2 border-dashed border-slate-200 rounded-xl p-10 hover:border-blue-400 transition-colors cursor-pointer bg-slate-50/50">
                        <div className="space-y-2">
                             <FileText className="w-10 h-10 text-slate-300 mx-auto" />
                             <p className="text-sm font-medium text-slate-600">Click to upload or drag and drop</p>
                             <p className="text-xs text-slate-400">CSV, XLS, XLSX</p>
                        </div>
                    </div>

                    <div className="mt-8 flex justify-center gap-4">
                         <button 
                            onClick={handleBulkUpload}
                            className="px-6 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                         >
                            <Plus className="w-4 h-4" /> Import Leads
                         </button>
                         <button className="px-6 py-2.5 bg-white border border-slate-200 text-slate-700 font-medium rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-2">
                            <Download className="w-4 h-4" /> Download Template
                         </button>
                    </div>
                </div>

                <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 flex items-start gap-3">
                    <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div>
                        <h4 className="text-sm font-bold text-blue-800">CSV Format Instructions</h4>
                        <p className="text-sm text-blue-700 mt-1">
                            Ensure your CSV has the following headers: <code className="bg-blue-100 px-1 py-0.5 rounded">Name</code>, <code className="bg-blue-100 px-1 py-0.5 rounded">Mobile</code>, <code className="bg-blue-100 px-1 py-0.5 rounded">City</code>, <code className="bg-blue-100 px-1 py-0.5 rounded">Source</code>. Rows with missing mobile numbers will be skipped.
                        </p>
                    </div>
                </div>
            </div>
        )}
      </div>
    );
  }

  // View: Lead Detail (Existing)
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => {
             setSelectedLead(null);
             setAiScript('');
             setAiAnalysis('');
             setShowScheduler(false);
          }} 
          className="p-2 hover:bg-slate-200 rounded-full transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-slate-600" />
        </button>
        <div>
          <h2 className="text-xl font-bold text-slate-900">{selectedLead.customerName}</h2>
          <p className="text-sm text-slate-500 flex items-center gap-2">
            ID: {selectedLead.id} 
            <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
            <StatusBadge stage={selectedLead.stage} />
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Column 1: Customer Info */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h3 className="text-sm font-semibold text-slate-800 uppercase tracking-wide mb-4">Customer Info</h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs text-slate-400">Mobile Number</label>
                <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-slate-900">{selectedLead.mobile}</p>
                    <div className="flex gap-2">
                         <button className="p-1.5 bg-green-100 text-green-700 rounded-lg hover:bg-green-200"><Phone className="w-4 h-4" /></button>
                         <button className="p-1.5 bg-green-500 text-white rounded-lg hover:bg-green-600"><MessageCircle className="w-4 h-4" /></button>
                    </div>
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-400">City</label>
                <p className="text-sm font-medium text-slate-900">{selectedLead.city}</p>
              </div>
              <div>
                <label className="text-xs text-slate-400">Employment Type</label>
                <p className="text-sm font-medium text-slate-900">{selectedLead.employmentType}</p>
              </div>
              <div>
                <label className="text-xs text-slate-400">Assigned Agent</label>
                <p className="text-sm font-medium text-slate-900">
                    {MOCK_AGENTS.find(a => a.id === selectedLead.assignedAgentId)?.name || 'Unassigned'}
                </p>
              </div>
            </div>
          </div>
          
           {/* AI Analysis Box */}
           <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-100">
             <div className="flex items-center justify-between mb-3">
               <h3 className="text-sm font-semibold text-indigo-900 flex items-center gap-2">
                 <Wand2 className="w-4 h-4" /> AI Risk Analysis
               </h3>
               {!aiAnalysis && (
                 <button 
                  onClick={() => handleAnalyzeRisk(selectedLead)}
                  disabled={loadingAnalysis}
                  className="text-xs bg-indigo-200 text-indigo-800 px-2 py-1 rounded hover:bg-indigo-300"
                 >
                   {loadingAnalysis ? 'Analyzing...' : 'Analyze'}
                 </button>
               )}
             </div>
             {aiAnalysis ? (
               <p className="text-sm text-indigo-800 italic">"{aiAnalysis}"</p>
             ) : (
               <p className="text-xs text-indigo-400">Click analyze to get drop-off risk assessment.</p>
             )}
           </div>
        </div>

        {/* Column 2: Eligibility Snapshot (READ ONLY) */}
        <div className="bg-slate-50 p-6 rounded-xl shadow-inner border border-slate-200 relative">
          <div className="absolute top-4 right-4 text-slate-400">
             <Lock className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-semibold text-slate-800 uppercase tracking-wide mb-6 flex items-center gap-2">
            Eligibility Snapshot <span className="text-[10px] bg-slate-200 px-2 py-0.5 rounded text-slate-500">READ-ONLY</span>
          </h3>

          <div className="space-y-6">
             <div className={`p-4 rounded-lg border ${selectedLead.isEligible ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                <label className="text-xs text-slate-500 uppercase font-bold">Status</label>
                <p className={`text-lg font-bold ${selectedLead.isEligible ? 'text-green-700' : 'text-red-700'}`}>
                    {selectedLead.isEligible ? 'ELIGIBLE' : 'NOT ELIGIBLE'}
                </p>
             </div>

             <div>
                <label className="text-xs text-slate-400">Max Ticket Size</label>
                <p className="text-xl font-bold text-slate-900">₹ {selectedLead.maxTicketSize.toLocaleString()}</p>
             </div>

             <div>
                <label className="text-xs text-slate-400">System Reasoning</label>
                <p className="text-sm text-slate-700 bg-white p-3 rounded border border-slate-200 mt-1">
                    {selectedLead.eligibilityReason}
                </p>
             </div>

             <div className="pt-4 border-t border-slate-200">
                <div className="flex items-center gap-2 text-yellow-600 bg-yellow-50 p-3 rounded text-xs">
                    <Info className="w-4 h-4 flex-shrink-0" />
                    As a Sales Manager, you cannot modify eligibility or route lenders.
                </div>
             </div>
          </div>
        </div>

        {/* Column 3: Follow-up Panel */}
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-full flex flex-col">
                <h3 className="text-sm font-semibold text-slate-800 uppercase tracking-wide mb-4">Action Panel</h3>
                
                <div className="flex-1 space-y-4">
                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                        <label className="text-xs text-slate-500 font-medium mb-2 block">Scheduled Follow-ups</label>
                        {selectedLead.followUps.length > 0 ? (
                            selectedLead.followUps.map(f => (
                                <div key={f.id} className="flex justify-between items-center text-sm py-1">
                                    <span className="text-slate-700">{f.date} ({f.type})</span>
                                    <span className="text-xs bg-white border px-1 rounded">{f.remarks}</span>
                                </div>
                            ))
                        ) : (
                            <p className="text-sm text-slate-400 italic">No pending follow-ups</p>
                        )}
                    </div>

                    <div className="pt-2">
                        <label className="text-xs text-slate-500 font-medium mb-1 block">Quick Actions</label>
                         <div className="grid grid-cols-2 gap-2">
                            <button 
                                onClick={() => setShowScheduler(!showScheduler)}
                                className={`flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-colors ${showScheduler ? 'bg-blue-100 text-blue-700' : 'bg-blue-50 text-blue-600 hover:bg-blue-100'}`}
                            >
                                <Calendar className="w-4 h-4" /> Schedule
                            </button>
                            <button className="flex items-center justify-center gap-2 py-2 bg-slate-50 text-slate-600 rounded-lg hover:bg-slate-100 text-sm font-medium transition-colors">
                                Log Attempt
                            </button>
                        </div>
                        
                        {/* Scheduler Popup */}
                        {showScheduler && (
                            <div className="mt-3 p-3 bg-blue-50 border border-blue-100 rounded-lg animate-fade-in shadow-sm relative z-10">
                                <div className="flex justify-between items-center mb-3">
                                    <label className="text-xs font-semibold text-blue-800 flex items-center gap-1">
                                        <Calendar className="w-3 h-3" /> New Follow-up
                                    </label>
                                    <button onClick={() => setShowScheduler(false)} className="p-1 hover:bg-blue-100 rounded">
                                        <X className="w-3 h-3 text-blue-400" />
                                    </button>
                                </div>
                                
                                <div className="space-y-3">
                                    <div>
                                        <label className="text-[10px] font-medium text-blue-600 mb-1 block">Date & Time</label>
                                        <input 
                                            type="datetime-local" 
                                            value={scheduleDate}
                                            onChange={(e) => setScheduleDate(e.target.value)}
                                            className="w-full text-xs p-2 border border-blue-200 rounded bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="text-[10px] font-medium text-blue-600 mb-1 block">Recurrence</label>
                                        <select className="w-full text-xs p-2 border border-blue-200 rounded bg-white focus:outline-none focus:ring-1 focus:ring-blue-500">
                                            <option value="none">Does not repeat</option>
                                            <option value="daily">Daily</option>
                                            <option value="weekly">Weekly</option>
                                            <option value="monthly">Monthly</option>
                                        </select>
                                    </div>

                                    <button className="w-full py-2 bg-blue-600 text-white text-xs font-medium rounded hover:bg-blue-700 transition-colors shadow-sm">
                                        Confirm Schedule
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* AI Assistant Section */}
                    <div className="pt-4 border-t border-slate-100">
                         <div className="flex items-center justify-between mb-2">
                            <label className="text-xs text-slate-500 font-medium flex items-center gap-1">
                                <Wand2 className="w-3 h-3 text-purple-500" /> AI Message Drafter
                            </label>
                         </div>
                         
                         {!aiScript ? (
                            <div className="flex gap-2">
                                <button 
                                    onClick={() => handleGenerateScript(selectedLead, 'professional')}
                                    disabled={loadingAi}
                                    className="flex-1 py-1.5 border border-purple-200 text-purple-700 text-xs rounded hover:bg-purple-50 disabled:opacity-50"
                                >
                                    Professional
                                </button>
                                <button 
                                    onClick={() => handleGenerateScript(selectedLead, 'friendly')}
                                    disabled={loadingAi}
                                    className="flex-1 py-1.5 border border-purple-200 text-purple-700 text-xs rounded hover:bg-purple-50 disabled:opacity-50"
                                >
                                    Friendly
                                </button>
                            </div>
                         ) : (
                             <div className="space-y-2">
                                 <textarea 
                                    className="w-full text-sm p-2 border border-purple-200 rounded-lg bg-purple-50 focus:outline-none focus:ring-1 focus:ring-purple-500"
                                    rows={4}
                                    value={aiScript}
                                    readOnly
                                 />
                                 <div className="flex gap-2">
                                     <button 
                                        onClick={() => navigator.clipboard.writeText(aiScript)}
                                        className="flex-1 py-1 bg-purple-600 text-white text-xs rounded hover:bg-purple-700"
                                     >
                                        Copy Text
                                     </button>
                                     <button 
                                        onClick={() => setAiScript('')}
                                        className="py-1 px-3 text-slate-500 text-xs hover:text-slate-700"
                                     >
                                        Clear
                                     </button>
                                 </div>
                             </div>
                         )}
                         {loadingAi && <p className="text-xs text-purple-500 mt-2 animate-pulse">Generating script...</p>}
                    </div>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};

export default Leads;