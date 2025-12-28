import React from 'react';
import { User, Mail, Phone, Bell, Shield, LogOut, Lock, Building, BadgeCheck } from 'lucide-react';

const Profile: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">My Profile</h2>
        <p className="text-slate-500">Manage your account settings and preferences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left Column: ID Card */}
        <div className="md:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm text-center">
            <div className="relative inline-block">
               <img 
                 src="https://picsum.photos/100/100?random=88" 
                 alt="Profile" 
                 className="w-24 h-24 rounded-full border-4 border-slate-50 shadow-md mx-auto"
               />
               <div className="absolute bottom-1 right-1 bg-green-500 w-5 h-5 rounded-full border-2 border-white" title="Active"></div>
            </div>
            <h3 className="mt-4 text-lg font-bold text-slate-900">Arjun Singh</h3>
            <p className="text-sm text-slate-500">Sales Manager</p>
            <div className="mt-4 flex justify-center gap-2">
               <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full border border-blue-100">
                 North Zone
               </span>
               <span className="px-3 py-1 bg-purple-50 text-purple-700 text-xs font-medium rounded-full border border-purple-100">
                 ID: SM-2024
               </span>
            </div>
          </div>

          <div className="bg-slate-900 text-white p-6 rounded-xl shadow-md">
             <div className="flex items-center gap-3 mb-4">
                <BadgeCheck className="w-6 h-6 text-yellow-400" />
                <div>
                   <h4 className="font-bold">Pro Status</h4>
                   <p className="text-xs text-slate-400">Top 10% Manager</p>
                </div>
             </div>
             <div className="w-full bg-slate-700 h-2 rounded-full mb-2">
                <div className="bg-yellow-400 h-2 rounded-full w-3/4"></div>
             </div>
             <p className="text-xs text-slate-400">75% to next bonus tier</p>
          </div>
        </div>

        {/* Right Column: Forms & Settings */}
        <div className="md:col-span-2 space-y-6">
          
          {/* Personal Details */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
             <div className="px-6 py-4 border-b border-slate-100 bg-slate-50">
                <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                   <User className="w-4 h-4 text-slate-400" /> Personal Details
                </h3>
             </div>
             <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                   <label className="text-xs font-medium text-slate-500 mb-1 block">Full Name</label>
                   <div className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg bg-slate-50 text-slate-600 cursor-not-allowed">
                      <User className="w-4 h-4 text-slate-400" /> Arjun Singh
                   </div>
                </div>
                <div>
                   <label className="text-xs font-medium text-slate-500 mb-1 block">Role</label>
                   <div className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg bg-slate-50 text-slate-600 cursor-not-allowed">
                      <Building className="w-4 h-4 text-slate-400" /> Sales Manager
                   </div>
                </div>
                <div>
                   <label className="text-xs font-medium text-slate-500 mb-1 block">Email Address</label>
                   <div className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg focus-within:ring-2 focus-within:ring-blue-500">
                      <Mail className="w-4 h-4 text-slate-400" /> 
                      <input type="email" defaultValue="arjun.singh@salesforce.one" className="flex-1 outline-none text-sm text-slate-900" />
                   </div>
                </div>
                <div>
                   <label className="text-xs font-medium text-slate-500 mb-1 block">Phone</label>
                   <div className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg focus-within:ring-2 focus-within:ring-blue-500">
                      <Phone className="w-4 h-4 text-slate-400" /> 
                      <input type="tel" defaultValue="+91 98765 00000" className="flex-1 outline-none text-sm text-slate-900" />
                   </div>
                </div>
             </div>
             <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 text-right">
                <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
                   Save Changes
                </button>
             </div>
          </div>

          {/* Settings Toggles */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
             <div className="px-6 py-4 border-b border-slate-100 bg-slate-50">
                <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                   <Shield className="w-4 h-4 text-slate-400" /> Security & Notifications
                </h3>
             </div>
             <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                   <div>
                      <p className="text-sm font-medium text-slate-900">Two-Factor Authentication</p>
                      <p className="text-xs text-slate-500">Add an extra layer of security to your account.</p>
                   </div>
                   <button className="w-11 h-6 bg-slate-200 rounded-full relative transition-colors">
                      <span className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-transform"></span>
                   </button>
                </div>
                <hr className="border-slate-100" />
                <div className="flex items-center justify-between">
                   <div>
                      <p className="text-sm font-medium text-slate-900">Email Notifications</p>
                      <p className="text-xs text-slate-500">Receive daily lead summaries and alerts.</p>
                   </div>
                   <button className="w-11 h-6 bg-green-500 rounded-full relative transition-colors">
                      <span className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-transform"></span>
                   </button>
                </div>
                <hr className="border-slate-100" />
                <div className="flex items-center justify-between">
                   <div>
                      <p className="text-sm font-medium text-slate-900">Desktop Push Notifications</p>
                      <p className="text-xs text-slate-500">Get notified instantly about new leads.</p>
                   </div>
                   <button className="w-11 h-6 bg-green-500 rounded-full relative transition-colors">
                      <span className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-transform"></span>
                   </button>
                </div>
             </div>
          </div>

           <div className="flex justify-end">
              <button className="text-red-600 text-sm font-medium flex items-center gap-2 hover:bg-red-50 px-4 py-2 rounded-lg transition-colors">
                 <LogOut className="w-4 h-4" /> Sign Out
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;