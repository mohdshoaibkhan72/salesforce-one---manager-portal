import React, { useState } from 'react';
import { MOCK_PARTNERS } from '../constants';
import { 
  TrendingUp, Search, Filter, Trophy, IndianRupee, Briefcase, 
  ChevronRight, Download, Users, Star, Crown, Zap, Phone, MessageCircle 
} from 'lucide-react';
import { Partner } from '../types';

const PartnerPerformance: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'volume' | 'payout' | 'leads'>('volume');
  const [filterType, setFilterType] = useState<string>('All');

  const filteredPartners = MOCK_PARTNERS.filter(partner => {
    const matchesSearch = partner.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          partner.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'All' || partner.type === filterType;
    return matchesSearch && matchesType;
  }).sort((a, b) => {
    if (sortBy === 'volume') return b.businessVolume - a.businessVolume;
    if (sortBy === 'payout') return b.payoutEarned - a.payoutEarned;
    if (sortBy === 'leads') return b.leadsReferred - a.leadsReferred;
    return 0;
  });

  // Stats Calculation
  const totalVolume = MOCK_PARTNERS.reduce((acc, curr) => acc + curr.businessVolume, 0);
  const totalPayout = MOCK_PARTNERS.reduce((acc, curr) => acc + curr.payoutEarned, 0);
  const topPartner = [...MOCK_PARTNERS].sort((a,b) => b.businessVolume - a.businessVolume)[0];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getTier = (volume: number) => {
    if (volume > 20000000) return { name: 'Platinum', color: 'text-slate-800 bg-slate-100 border-slate-300', icon: Crown };
    if (volume > 10000000) return { name: 'Gold', color: 'text-yellow-700 bg-yellow-50 border-yellow-200', icon: Trophy };
    return { name: 'Silver', color: 'text-slate-500 bg-slate-50 border-slate-200', icon: Star };
  };

  const getTypeColor = (type: string) => {
    switch(type) {
      case 'DSA': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Connector': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Referral Partner': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Partner Performance</h2>
          <p className="text-slate-500">Monitor channel partner growth and payout distribution.</p>
        </div>
        <div className="flex gap-2">
            <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 font-medium rounded-lg hover:bg-slate-50 flex items-center gap-2 text-sm shadow-sm transition-all">
                <Download className="w-4 h-4" /> Export Report
            </button>
        </div>
      </div>

      {/* Hero Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         {/* Card 1: Volume */}
         <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
               <Briefcase className="w-24 h-24" />
            </div>
            <div className="relative z-10">
               <div className="flex items-center gap-2 mb-2">
                  <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                    <TrendingUp className="w-5 h-5 text-indigo-300" />
                  </div>
                  <p className="text-indigo-200 text-sm font-medium">Total Volume</p>
               </div>
               <h3 className="text-3xl font-bold tracking-tight">{formatCurrency(totalVolume)}</h3>
               <p className="text-xs text-indigo-300 mt-2 flex items-center gap-1">
                  <span className="text-green-400 bg-green-400/10 px-1.5 py-0.5 rounded flex items-center gap-1">
                    <Zap className="w-3 h-3" /> +12%
                  </span> 
                  vs last month
               </p>
            </div>
         </div>

         {/* Card 2: Payouts */}
         <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm relative overflow-hidden group hover:border-green-200 transition-colors">
            <div className="relative z-10">
               <div className="flex items-center gap-2 mb-2">
                  <div className="p-2 bg-green-50 rounded-lg">
                    <IndianRupee className="w-5 h-5 text-green-600" />
                  </div>
                  <p className="text-slate-500 text-sm font-medium">Payouts Disbursed</p>
               </div>
               <h3 className="text-3xl font-bold text-slate-900">{formatCurrency(totalPayout)}</h3>
               <p className="text-xs text-slate-400 mt-2">100% payouts processed on time</p>
            </div>
         </div>

         {/* Card 3: Top Partner */}
         <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-2xl p-6 border border-amber-100 shadow-sm relative overflow-hidden">
             <div className="absolute -right-6 -top-6 text-amber-100 opacity-50">
               <Crown className="w-32 h-32" />
             </div>
             <div className="relative z-10">
               <div className="flex items-center gap-2 mb-2">
                   <span className="px-2 py-1 bg-amber-100 text-amber-700 text-[10px] font-bold uppercase tracking-wider rounded-full border border-amber-200">
                     #1 Performer
                   </span>
               </div>
               <h3 className="text-xl font-bold text-slate-900 truncate pr-4">{topPartner.name}</h3>
               <div className="mt-3 flex items-center gap-3">
                   <div className="px-3 py-1.5 bg-white/60 rounded-lg border border-amber-100 backdrop-blur-sm">
                      <p className="text-[10px] text-slate-500 uppercase font-bold">Volume</p>
                      <p className="text-sm font-bold text-slate-800">{formatCurrency(topPartner.businessVolume)}</p>
                   </div>
                   <div className="px-3 py-1.5 bg-white/60 rounded-lg border border-amber-100 backdrop-blur-sm">
                      <p className="text-[10px] text-slate-500 uppercase font-bold">Leads</p>
                      <p className="text-sm font-bold text-slate-800">{topPartner.leadsReferred}</p>
                   </div>
               </div>
             </div>
         </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-2 w-full md:w-auto">
             <div className="relative flex-1 md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                    type="text" 
                    placeholder="Search partners..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                />
             </div>
             <div className="h-8 w-px bg-slate-200 mx-2 hidden md:block"></div>
             <div className="flex gap-1 overflow-x-auto pb-1 md:pb-0 w-full md:w-auto no-scrollbar">
                {['All', 'DSA', 'Connector', 'Referral Partner'].map(type => (
                    <button
                        key={type}
                        onClick={() => setFilterType(type)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-colors whitespace-nowrap ${
                            filterType === type 
                            ? 'bg-indigo-50 text-indigo-700 border-indigo-200' 
                            : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                        }`}
                    >
                        {type}
                    </button>
                ))}
             </div>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
            <span className="text-xs text-slate-500 font-medium whitespace-nowrap">Sort by:</span>
            <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
                <option value="volume">Volume (High-Low)</option>
                <option value="payout">Payout (High-Low)</option>
                <option value="leads">Leads (High-Low)</option>
            </select>
        </div>
      </div>

      {/* Partner List Grid */}
      <div className="grid grid-cols-1 gap-4">
        {filteredPartners.map((partner) => {
            const Tier = getTier(partner.businessVolume);
            const conversionRate = Math.round((partner.convertedLeads / partner.leadsReferred) * 100);
            
            return (
            <div key={partner.id} className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden group">
                {/* Header */}
                <div className="px-6 py-4 border-b border-slate-50 flex items-center justify-between bg-slate-50/30">
                    <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${getTypeColor(partner.type)} border`}>
                            {partner.name.substring(0, 2).toUpperCase()}
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900 leading-tight">{partner.name}</h3>
                            <div className="flex items-center gap-2 mt-1">
                                <span className={`text-[10px] px-2 py-0.5 rounded border ${getTypeColor(partner.type)}`}>
                                    {partner.type}
                                </span>
                                <span className="text-[10px] text-slate-400">• ID: {partner.id}</span>
                            </div>
                        </div>
                    </div>
                    <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold ${Tier.color}`}>
                        <Tier.icon className="w-3 h-3" />
                        {Tier.name} Tier
                    </div>
                </div>

                {/* Body metrics */}
                <div className="p-6 grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
                    
                    {/* Metric 1: Business Volume */}
                    <div className="md:col-span-1 border-r border-slate-100 last:border-0 pr-4">
                        <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">Total Volume</p>
                        <p className="text-2xl font-bold text-slate-900">{formatCurrency(partner.businessVolume)}</p>
                    </div>

                    {/* Metric 2: Payouts */}
                    <div className="md:col-span-1 border-r border-slate-100 last:border-0 pr-4">
                        <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">Payout Earned</p>
                        <p className="text-xl font-bold text-green-600 flex items-center gap-1">
                            {formatCurrency(partner.payoutEarned)}
                        </p>
                    </div>

                    {/* Metric 3: Funnel Visualization */}
                    <div className="md:col-span-2 pl-2">
                        <div className="flex justify-between items-end mb-2">
                             <div>
                                <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-0.5">Conversion Quality</p>
                                <p className="text-sm font-semibold text-slate-700">
                                    <span className="text-indigo-600">{partner.convertedLeads}</span> / {partner.leadsReferred} Leads
                                </p>
                             </div>
                             <span className="text-lg font-bold text-indigo-600">{conversionRate}%</span>
                        </div>
                        <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                            <div 
                                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500"
                                style={{ width: `${conversionRate}%` }}
                            ></div>
                        </div>
                    </div>
                </div>

                {/* Footer Actions */}
                <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                    <p className="text-xs text-slate-500 italic flex items-center gap-1">
                       <span className={`w-2 h-2 rounded-full ${partner.status === 'Active' ? 'bg-green-500' : 'bg-slate-300'}`}></span>
                       Status: {partner.status}
                    </p>
                    
                    <div className="flex items-center gap-2">
                        <button className="p-2 text-slate-500 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors" title="WhatsApp">
                            <MessageCircle className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Call">
                            <Phone className="w-4 h-4" />
                        </button>
                        <div className="h-4 w-px bg-slate-200 mx-1"></div>
                        <button className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 px-3 py-1.5 rounded-lg hover:bg-indigo-50 transition-colors">
                            View Ledger <ChevronRight className="w-3 h-3" />
                        </button>
                    </div>
                </div>
            </div>
            );
        })}

        {filteredPartners.length === 0 && (
            <div className="text-center py-16 bg-white rounded-xl border border-dashed border-slate-200">
                <Search className="w-12 h-12 text-slate-200 mx-auto mb-3" />
                <h3 className="text-slate-900 font-medium">No partners found</h3>
                <p className="text-slate-500 text-sm">Try adjusting your filters or search terms.</p>
                <button 
                    onClick={() => {setSearchTerm(''); setFilterType('All')}}
                    className="mt-4 text-indigo-600 text-sm font-medium hover:underline"
                >
                    Clear all filters
                </button>
            </div>
        )}
      </div>
    </div>
  );
};

export default PartnerPerformance;