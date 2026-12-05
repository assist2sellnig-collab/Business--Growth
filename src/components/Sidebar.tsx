import React from 'react';
import { 
  LayoutDashboard, 
  MapPin, 
  AlertTriangle, 
  Users, 
  Stethoscope, 
  Gift, 
  Megaphone, 
  Kanban, 
  Clock, 
  TrendingUp, 
  CheckSquare, 
  Settings,
  ChevronRight
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, isOpen, setIsOpen }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'market', label: 'Market Intelligence', icon: MapPin },
    { id: 'painpoints', label: 'Pain Point Engine', icon: AlertTriangle },
    { id: 'buyers', label: 'Buyer Intelligence', icon: Users },
    { id: 'diagnosis', label: 'Business Diagnosis', icon: Stethoscope },
    { id: 'offers', label: 'Offer Creation', icon: Gift },
    { id: 'marketing', label: 'Marketing Generator', icon: Megaphone },
    { id: 'crm', label: 'CRM & Pipeline', icon: Kanban },
    { id: 'followup', label: 'Follow-up & Recovery', icon: Clock },
    { id: 'retention', label: 'Retention & Analytics', icon: TrendingUp },
    { id: 'actionplan', label: 'Growth Action Plan', icon: CheckSquare },
    { id: 'settings', label: 'Settings & Backup', icon: Settings },
  ];

  return (
    <aside className={`
      fixed lg:static inset-y-0 left-0 z-40 w-64 bg-slate-900 text-slate-300 border-r border-slate-800 flex flex-col transition-transform duration-300 ease-in-out
      ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
    `}>
      <div className="p-4 border-b border-slate-800 flex items-center justify-between">
        <span className="text-xs uppercase tracking-wider text-blue-400 font-bold">Navigation Modules</span>
        <button 
          onClick={() => setIsOpen(false)} 
          className="lg:hidden text-slate-400 hover:text-white"
        >
          ✕
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsOpen(false);
              }}
              className={`
                w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all
                ${isActive 
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-900/50' 
                  : 'hover:bg-slate-800/80 text-slate-300 hover:text-white'}
              `}
            >
              <div className="flex items-center space-x-3">
                <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-blue-400'}`} />
                <span className="truncate">{item.label}</span>
              </div>
              {isActive && <ChevronRight className="w-4 h-4 text-blue-200" />}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800 bg-slate-950/50 text-xs text-slate-400">
        <div className="font-semibold text-slate-300 mb-1">Business Growth Engine</div>
        <p>Offline-First Market Intelligence & Customer Acquisition for Nigerian Entrepreneurs.</p>
      </div>
    </aside>
  );
};
