import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Leads from './components/Leads';
import TeamPerformance from './components/TeamPerformance';
import Reports from './components/Reports';
import PartnerOnboarding from './components/PartnerOnboarding';
import NewReferralPartner from './components/NewReferralPartner';
import FollowUps from './components/FollowUps';
import Profile from './components/Profile';
import { Menu, Bell } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderView = () => {
    switch(currentView) {
      case 'dashboard': return <Dashboard />;
      case 'leads': return <Leads />;
      case 'partners': return <PartnerOnboarding />;
      case 'referral_creation': return <NewReferralPartner />;
      case 'team': return <TeamPerformance />;
      case 'reports': return <Reports />;
      case 'followups': return <FollowUps />;
      case 'profile': return <Profile />;
      default: return (
        <div className="flex items-center justify-center h-96 text-slate-400">
           Work in progress for {currentView}
        </div>
      );
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar 
        currentView={currentView} 
        setCurrentView={setCurrentView} 
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

      <div className="flex-1 flex flex-col min-w-0 md:pl-64 transition-all duration-300">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-6 z-10">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="md:hidden p-2 -ml-2 text-slate-500 hover:text-slate-700"
          >
            <Menu className="w-6 h-6" />
          </button>

          <div className="flex-1 md:flex-none"></div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-400 hover:text-slate-600">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-slate-100">
              <div className="hidden sm:block text-right">
                <p className="text-sm font-medium text-slate-900">Arjun Singh</p>
                <p className="text-xs text-slate-500">Sales Manager</p>
              </div>
              <img 
                src="https://picsum.photos/100/100?random=88" 
                alt="Profile" 
                className="w-9 h-9 rounded-full bg-slate-200 border border-white shadow-sm"
              />
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
           <div className="max-w-7xl mx-auto">
             {renderView()}
           </div>
        </main>
      </div>
    </div>
  );
};

export default App;