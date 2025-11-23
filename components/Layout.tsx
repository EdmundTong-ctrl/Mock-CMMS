import React from 'react';
import StatsSidebar from './StatsSidebar';
import { WorkOrder, Status } from '../types';
import { Search, Plus, LayoutTemplate, Table as TableIcon, Filter } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  currentView: 'work-orders' | 'schedule' | 'dashboard';
  onNavigate: (view: 'work-orders' | 'schedule' | 'dashboard') => void;
  workOrders: WorkOrder[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  filterStatus: Status | 'All';
  setFilterStatus: (s: Status | 'All') => void;
  onNewOrder: () => void;
  listViewMode?: 'split' | 'table';
  setListViewMode?: (mode: 'split' | 'table') => void;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  currentView,
  onNavigate,
  workOrders,
  searchQuery,
  setSearchQuery,
  filterStatus,
  setFilterStatus,
  onNewOrder,
  listViewMode,
  setListViewMode
}) => {
  return (
    <div className="flex h-screen bg-slate-100 font-sans">
      {/* Sidebar */}
      <aside className="hidden md:flex h-full z-20 shadow-xl">
        <StatsSidebar 
          workOrders={workOrders} 
          currentView={currentView}
          onNavigate={onNavigate}
        />
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden bg-slate-50">
        {/* Global Top Bar */}
        <div className="px-6 py-4 bg-white border-b border-slate-200 flex flex-col gap-4 z-30">
           <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  {currentView === 'work-orders' ? 'Work Orders' : currentView === 'schedule' ? 'Schedule' : 'Dashboard'}
                </h1>
                <p className="text-sm text-slate-500">
                  {currentView === 'work-orders' && 'Manage and track maintenance tasks'}
                  {currentView === 'schedule' && 'View upcoming maintenance timeline'}
                  {currentView === 'dashboard' && 'System overview and analytics'}
                </p>
              </div>
              
              <div className="flex items-center gap-3">
                {/* View Toggle - Only for Work Orders List */}
                {currentView === 'work-orders' && listViewMode && setListViewMode && (
                  <div className="hidden md:flex bg-slate-100 p-1 rounded-lg border border-slate-200">
                    <button 
                      onClick={() => setListViewMode('split')}
                      className={`p-2 rounded-md transition-all ${listViewMode === 'split' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                      title="Split View"
                    >
                      <LayoutTemplate size={18} />
                    </button>
                    <button 
                      onClick={() => setListViewMode('table')}
                      className={`p-2 rounded-md transition-all ${listViewMode === 'table' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                      title="Table View"
                    >
                      <TableIcon size={18} />
                    </button>
                  </div>
                )}

                <button 
                   onClick={onNewOrder}
                   className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg transition-colors shadow-sm flex items-center gap-2 font-medium"
                >
                   <Plus size={18} />
                   <span className="hidden sm:inline">New Order</span>
                </button>
              </div>
           </div>

           {/* Global Filters Row */}
           <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative w-full md:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input 
                  type="text" 
                  placeholder="Search work orders, assets..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>

              <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-1 scrollbar-hide">
                 {['All', Status.OPEN, Status.IN_PROGRESS, Status.COMPLETED].map(status => (
                   <button
                      key={status}
                      onClick={() => setFilterStatus(status as any)}
                      className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors border ${
                        filterStatus === status 
                        ? 'bg-slate-800 text-white border-slate-800' 
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                   >
                     {status}
                   </button>
                 ))}
              </div>
           </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-hidden relative">
          {children}
        </div>
      </main>
    </div>
  );
};