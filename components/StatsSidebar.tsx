import React from 'react';
import { 
  LayoutDashboard, 
  ClipboardList, 
  CalendarDays, 
  Users, 
  Settings,
  AlertCircle,
  Zap
} from 'lucide-react';
import { WorkOrder, Priority } from '../types';

interface StatsSidebarProps {
  workOrders: WorkOrder[];
  currentView: string;
  onNavigate: (view: 'work-orders' | 'schedule' | 'dashboard') => void;
}

const StatsSidebar: React.FC<StatsSidebarProps> = ({ workOrders, currentView, onNavigate }) => {
  const criticalCount = workOrders.filter(w => w.priority === Priority.CRITICAL).length;
  const highCount = workOrders.filter(w => w.priority === Priority.HIGH).length;

  return (
    <div className="w-64 bg-slate-900 text-white flex flex-col h-full shrink-0 transition-all duration-300">
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
           <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-900/50">
             <Zap className="text-white fill-current" size={18} />
           </div>
           <span className="font-bold text-lg tracking-tight">NexGen CMMS</span>
        </div>
      </div>

      <div className="p-4">
        <div className="mb-6">
          <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 px-2">Overview</h3>
          <nav className="space-y-1">
            <button 
              onClick={() => onNavigate('work-orders')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-all ${
                currentView === 'work-orders' 
                ? 'bg-blue-600 text-white shadow-md shadow-blue-900/30' 
                : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800'
              }`}
            >
              <ClipboardList size={18} />
              Work Orders
            </button>
            <button 
              onClick={() => onNavigate('schedule')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-all ${
                currentView === 'schedule' 
                ? 'bg-blue-600 text-white shadow-md shadow-blue-900/30' 
                : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800'
              }`}
            >
              <CalendarDays size={18} />
              Schedule
            </button>
             <button 
              onClick={() => onNavigate('dashboard')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-all ${
                currentView === 'dashboard' 
                ? 'bg-blue-600 text-white shadow-md shadow-blue-900/30' 
                : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800'
              }`}
            >
              <LayoutDashboard size={18} />
              Dashboard
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800 rounded-lg transition-colors">
              <Users size={18} />
              Team
            </button>
          </nav>
        </div>

        <div>
          <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 px-2">Critical Alerts</h3>
          <div className="space-y-3">
            {criticalCount > 0 && (
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center gap-3 animate-in fade-in slide-in-from-left-4 duration-500">
                <AlertCircle className="text-red-500 shrink-0" size={20} />
                <div>
                   <p className="text-sm font-medium text-red-400">{criticalCount} Critical Orders</p>
                   <p className="text-xs text-red-500/70">Requires immediate action</p>
                </div>
              </div>
            )}
             {highCount > 0 && (
              <div className="p-3 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center gap-3 animate-in fade-in slide-in-from-left-4 duration-700 delay-100">
                <AlertCircle className="text-orange-500 shrink-0" size={20} />
                <div>
                   <p className="text-sm font-medium text-orange-400">{highCount} High Priority</p>
                   <p className="text-xs text-orange-500/70">Due within 24 hours</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-auto p-4 border-t border-slate-800">
        <a href="#" className="flex items-center gap-3 px-3 py-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800 rounded-lg transition-colors">
          <Settings size={18} />
          Settings
        </a>
      </div>
    </div>
  );
};

export default StatsSidebar;