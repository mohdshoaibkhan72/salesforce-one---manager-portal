import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend, LineChart, Line 
} from 'recharts';
import { MOCK_LEADS, MOCK_AGENTS } from '../constants';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-4 border border-slate-100 shadow-xl rounded-xl z-50 min-w-[150px]">
        {label && <p className="font-bold text-slate-800 text-sm mb-2 border-b border-slate-100 pb-1">{label}</p>}
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center justify-between gap-4 text-sm py-1">
            <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.fill || entry.color || entry.payload.fill }}></div>
                <span className="text-slate-500">{entry.name}</span>
            </div>
            <span className="font-bold text-slate-900">{entry.value} {entry.unit}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const Reports: React.FC = () => {
  // Data Preparation
  
  // 1. Funnel Data
  const stageCounts = MOCK_LEADS.reduce((acc, lead) => {
    acc[lead.stage] = (acc[lead.stage] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const funnelData = [
    { name: 'New', count: stageCounts['New'] || 0 },
    { name: 'Contacted', count: stageCounts['Contacted'] || 0 },
    { name: 'Docs Collected', count: stageCounts['Documents Collected'] || 0 },
    { name: 'Submitted', count: stageCounts['Submitted'] || 0 },
    { name: 'Approved', count: stageCounts['Approved'] || 0 },
  ];

  // 2. Source Data
  const sourceCounts = MOCK_LEADS.reduce((acc, lead) => {
    acc[lead.source] = (acc[lead.source] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const sourceData = Object.keys(sourceCounts).map(source => ({
    name: source,
    value: sourceCounts[source]
  }));

  // 3. Agent Comparison Data
  const agentData = MOCK_AGENTS.map(agent => ({
    name: agent.name.split(' ')[0], // First name
    leads: agent.leadsAssigned,
    conversion: agent.conversionRate
  }));

  return (
    <div className="space-y-8 animate-fade-in">
       <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Analytics & Reports</h2>
          <p className="text-slate-500">Deep insights into funnel performance and team efficiency.</p>
        </div>
        <div className="flex gap-2">
           <select className="bg-white border border-slate-200 text-sm rounded-lg px-3 py-2 focus:outline-none">
              <option>Last 30 Days</option>
              <option>This Quarter</option>
              <option>This Year</option>
           </select>
           <button className="bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-700">Export PDF</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Chart 1: Conversion Funnel */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
             <h3 className="font-bold text-slate-800 mb-4">Lead Conversion Funnel</h3>
             <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                   <BarChart data={funnelData} layout="vertical" margin={{ left: 20 }}>
                      <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                      <XAxis type="number" hide />
                      <YAxis dataKey="name" type="category" width={100} tick={{fontSize: 12}} />
                      <Tooltip content={<CustomTooltip />} cursor={{fill: 'transparent'}} />
                      <Bar dataKey="count" name="Leads" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={30}>
                        {
                            funnelData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))
                        }
                      </Bar>
                   </BarChart>
                </ResponsiveContainer>
             </div>
          </div>

          {/* Chart 2: Source Distribution */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
             <h3 className="font-bold text-slate-800 mb-4">Lead Sources</h3>
             <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                   <PieChart>
                      <Pie
                        data={sourceData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                        nameKey="name"
                      >
                        {sourceData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip content={<CustomTooltip />} />
                      <Legend verticalAlign="bottom" height={36} />
                   </PieChart>
                </ResponsiveContainer>
             </div>
          </div>

          {/* Chart 3: Agent Performance */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm lg:col-span-2">
             <h3 className="font-bold text-slate-800 mb-4">Agent Performance: Leads vs Conversion</h3>
             <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                   <BarChart data={agentData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="name" tick={{fontSize: 12}} />
                      <YAxis yAxisId="left" orientation="left" stroke="#8884d8" />
                      <YAxis yAxisId="right" orientation="right" stroke="#82ca9d" unit="%" />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend />
                      <Bar yAxisId="left" dataKey="leads" name="Leads Assigned" fill="#8884d8" radius={[4, 4, 0, 0]} />
                      <Bar yAxisId="right" dataKey="conversion" name="Conversion Rate" unit="%" fill="#82ca9d" radius={[4, 4, 0, 0]} />
                   </BarChart>
                </ResponsiveContainer>
             </div>
          </div>
      </div>
    </div>
  );
};

export default Reports;