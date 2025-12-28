import React, { useState } from 'react';
import { MOCK_LEADS } from '../constants';
import { Phone, MessageCircle, Calendar, CheckCircle, Clock, AlertCircle, ArrowRight } from 'lucide-react';
import { Lead } from '../types';

interface FollowUpItem {
  leadId: string;
  leadName: string;
  mobile: string;
  id: string;
  date: string;
  type: 'Call' | 'WhatsApp' | 'Email';
  remarks: string;
  completed: boolean;
  stage: string;
}

interface FollowUpCardProps {
  item: FollowUpItem;
  colorClass: string;
}

const FollowUpCard: React.FC<FollowUpCardProps> = ({ item, colorClass }) => (
  <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex items-start justify-between group">
    <div className="flex gap-4">
      <div className={`mt-1 w-10 h-10 rounded-full flex items-center justify-center ${item.type === 'Call' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'}`}>
        {item.type === 'Call' ? <Phone className="w-5 h-5" /> : <MessageCircle className="w-5 h-5" />}
      </div>
      <div>
        <h4 className="font-semibold text-slate-900">{item.leadName}</h4>
        <p className="text-xs text-slate-500 mb-1">ID: {item.leadId} • {item.stage}</p>
        <div className="flex items-center gap-2 text-sm text-slate-700 mt-1">
           <Calendar className="w-3 h-3 text-slate-400" />
           <span className={colorClass}>{item.date}</span>
        </div>
        <p className="text-xs text-slate-500 mt-2 bg-slate-50 p-2 rounded inline-block">
           "{item.remarks}"
        </p>
      </div>
    </div>
    <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
      <button className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100" title="Mark Complete">
        <CheckCircle className="w-5 h-5" />
      </button>
      <button className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100" title="View Lead">
        <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  </div>
);

const FollowUps: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'calls' | 'whatsapp'>('all');

  // Flatten and process follow-ups from all leads
  const allFollowUps: FollowUpItem[] = MOCK_LEADS.flatMap(lead => 
    lead.followUps.map(fu => ({
      ...fu,
      leadId: lead.id,
      leadName: lead.customerName,
      mobile: lead.mobile,
      stage: lead.stage
    }))
  ).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const filteredItems = allFollowUps.filter(item => {
    if (filter === 'calls') return item.type === 'Call';
    if (filter === 'whatsapp') return item.type === 'WhatsApp';
    return true;
  });

  // Grouping logic (simplified for demo)
  const overdue = filteredItems.slice(0, 1);
  const today = filteredItems.slice(1, 3);
  const upcoming = filteredItems.slice(3);

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Follow-ups</h2>
          <p className="text-slate-500">Manage your daily calls and customer touchpoints.</p>
        </div>
        
        <div className="bg-white p-1 rounded-lg border border-slate-200 flex">
          {['all', 'calls', 'whatsapp'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={`px-4 py-2 text-sm font-medium rounded-md capitalize transition-colors ${filter === f ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        {/* Overdue Section */}
        {overdue.length > 0 && (
          <section>
             <h3 className="text-sm font-bold text-red-600 uppercase tracking-wide mb-3 flex items-center gap-2">
               <AlertCircle className="w-4 h-4" /> Overdue
             </h3>
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
               {overdue.map(item => <FollowUpCard key={item.id} item={item} colorClass="text-red-600 font-medium" />)}
             </div>
          </section>
        )}

        {/* Today Section */}
        <section>
           <h3 className="text-sm font-bold text-blue-600 uppercase tracking-wide mb-3 flex items-center gap-2">
             <Clock className="w-4 h-4" /> Today
           </h3>
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
             {today.length > 0 ? (
                today.map(item => <FollowUpCard key={item.id} item={item} colorClass="text-blue-600 font-medium" />)
             ) : (
                <div className="p-8 bg-white rounded-xl border border-dashed border-slate-300 text-center text-slate-400">
                    No tasks scheduled for today.
                </div>
             )}
           </div>
        </section>

        {/* Upcoming Section */}
        {upcoming.length > 0 && (
          <section>
             <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wide mb-3 flex items-center gap-2">
               <Calendar className="w-4 h-4" /> Upcoming
             </h3>
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
               {upcoming.map(item => <FollowUpCard key={item.id} item={item} colorClass="text-slate-600" />)}
             </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default FollowUps;