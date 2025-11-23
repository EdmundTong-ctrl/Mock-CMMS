import React, { useState, useMemo } from 'react';
import { MOCK_WORK_ORDERS } from './constants';
import { WorkOrder, Status, Priority } from './types';
import StatsSidebar from './components/StatsSidebar';
import WorkOrderCard from './components/WorkOrderCard';
import WorkOrderDetail from './components/WorkOrderDetail';
import WorkOrderTable from './components/WorkOrderTable';
import NewWorkOrderModal from './components/NewWorkOrderModal';
import ScheduleView from './components/ScheduleView';
import { Search, Filter, Plus, ClipboardList, LayoutTemplate, Table as TableIcon } from 'lucide-react';

type ViewMode = 'split' | 'table';
type PageView = 'work-orders' | 'schedule' | 'dashboard';

function App() {
  const [currentView, setCurrentView] = useState<PageView>('work-orders');
  const [selectedWorkOrderId, setSelectedWorkOrderId] = useState<string | null>(MOCK_WORK_ORDERS[0].id);
  const [workOrders, setWorkOrders] = useState<WorkOrder[]>(MOCK_WORK_ORDERS);
  const [filterStatus, setFilterStatus] = useState<Status | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [listViewMode, setListViewMode] = useState<ViewMode>('split');

  const selectedWorkOrder = useMemo(() => 
    workOrders.find(w => w.id === selectedWorkOrderId), 
    [workOrders, selectedWorkOrderId]
  );

  const filteredWorkOrders = useMemo(() => {
    return workOrders.filter(wo => {
      const matchesSearch = 
        wo.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        wo.assetName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        wo.id.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesFilter = filterStatus === 'All' || wo.status === filterStatus;
      
      return matchesSearch && matchesFilter;
    });
  }, [workOrders, searchQuery, filterStatus]);

  const handleStatusChange = (id: string, newStatus: Status) => {
    setWorkOrders(prev => prev.map(wo => 
      wo.id === id ? { ...wo, status: newStatus } : wo
    ));
  };

  const handleCreateOrder = (orderData: Partial<WorkOrder>) => {
    const newOrder: WorkOrder = {
      id: `WO-${new Date().getFullYear()}-${105 + workOrders.length}`,
      title: orderData.title!,
      assetName: orderData.assetName!,
      assetId: `AST-${Math.floor(Math.random() * 9000) + 1000}`,
      description: orderData.description!,
      priority: orderData.priority || Priority.MEDIUM,
      status: Status.OPEN,
      createdAt: new Date().toISOString(),
      dueDate: orderData.dueDate ? new Date(orderData.dueDate).toISOString() : new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(),
      location: orderData.location || 'Unknown Location',
      category: orderData.category || 'General',
      estimatedHours: Number(orderData.estimatedHours) || 1,
      assignedTo: undefined,
    };
    
    setWorkOrders(prev => [newOrder, ...prev]);
    // Switch to work orders view to see the new item
    setCurrentView('work-orders');
    setSelectedWorkOrderId(newOrder.id);
    setIsCreateModalOpen(false);
    setFilterStatus('All');
  };

  const handleOrderClick = (id: string) => {
    setSelectedWorkOrderId(id);
  };

  return (
    <div className="flex h-screen bg-slate-100 font-sans">
      {/* Sidebar - Always Visible on Desktop */}
      <aside className="hidden md:flex h-full z-20 shadow-xl">
        <StatsSidebar 
          workOrders={workOrders} 
          currentView={currentView}
          onNavigate={setCurrentView}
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
                {currentView === 'work-orders' && (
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
                   onClick={() => setIsCreateModalOpen(true)}
                   className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg transition-colors shadow-sm flex items-center gap-2 font-medium"
                >
                   <Plus size={18} />
                   <span className="hidden sm:inline">New Order</span>
                </button>
              </div>
           </div>

           {/* Global Filters Row - Applies to both List and Schedule */}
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

        {/* View Area */}
        <div className="flex-1 overflow-hidden relative">
          
          {currentView === 'work-orders' && listViewMode === 'split' && (
            <div className="flex h-full">
              {/* List Column */}
              <div className={`
                w-full md:w-96 border-r border-slate-200 bg-white flex flex-col z-10 overflow-hidden
                ${selectedWorkOrderId ? 'hidden md:flex' : 'flex'}
              `}>
                <div className="flex-1 overflow-y-auto p-3 bg-slate-50">
                  {filteredWorkOrders.map(wo => (
                    <WorkOrderCard 
                      key={wo.id} 
                      workOrder={wo} 
                      isActive={selectedWorkOrderId === wo.id}
                      onClick={setSelectedWorkOrderId}
                    />
                  ))}
                  {filteredWorkOrders.length === 0 && (
                     <div className="text-center py-10 px-4">
                        <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3 text-slate-400">
                           <Filter size={20} />
                        </div>
                        <h3 className="text-slate-900 font-medium mb-1">No Work Orders Found</h3>
                        <p className="text-sm text-slate-500">Try adjusting your search or filters.</p>
                     </div>
                  )}
                </div>
              </div>

              {/* Detail Column */}
              <div className={`
                flex-1 bg-slate-50 relative h-full
                ${!selectedWorkOrderId ? 'hidden md:flex items-center justify-center' : 'flex'}
              `}>
                {selectedWorkOrderId && selectedWorkOrder ? (
                  <WorkOrderDetail 
                    workOrder={selectedWorkOrder} 
                    onClose={() => setSelectedWorkOrderId(null)}
                    onStatusChange={handleStatusChange}
                  />
                ) : (
                  <div className="text-center p-8 opacity-50">
                    <div className="w-32 h-32 bg-slate-200 rounded-full mx-auto mb-6 flex items-center justify-center">
                       <ClipboardList className="text-slate-400 w-16 h-16" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-800 mb-2">Select a Work Order</h2>
                    <p className="text-slate-500">Choose an item from the list to view details.</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {currentView === 'work-orders' && listViewMode === 'table' && (
            <div className="h-full overflow-y-auto p-6 bg-slate-50">
               <WorkOrderTable 
                 workOrders={filteredWorkOrders} 
                 onRowClick={handleOrderClick} 
               />
            </div>
          )}

          {currentView === 'schedule' && (
             <ScheduleView 
                workOrders={filteredWorkOrders} 
                onEventClick={handleOrderClick}
             />
          )}

          {currentView === 'dashboard' && (
            <div className="h-full flex items-center justify-center text-slate-400 bg-slate-50">
               <div className="text-center">
                 <p className="text-lg font-medium">Dashboard Analytics Coming Soon</p>
                 <p className="text-sm mt-1">Check back for system KPIs and reporting.</p>
               </div>
            </div>
          )}

          {/* Slide-over Drawer for Table/Schedule View Details */}
          {((currentView === 'work-orders' && listViewMode === 'table') || currentView === 'schedule') && selectedWorkOrderId && selectedWorkOrder && (
             <div className="absolute inset-0 z-40 flex justify-end bg-slate-900/20 backdrop-blur-[1px]">
                <div 
                  className="w-full md:w-[800px] h-full bg-white shadow-2xl animate-in slide-in-from-right duration-300 flex flex-col"
                  role="dialog"
                >
                   <WorkOrderDetail 
                     workOrder={selectedWorkOrder} 
                     onClose={() => setSelectedWorkOrderId(null)}
                     onStatusChange={handleStatusChange}
                   />
                </div>
             </div>
          )}

        </div>

        {/* Modal */}
        <NewWorkOrderModal 
          isOpen={isCreateModalOpen} 
          onClose={() => setIsCreateModalOpen(false)} 
          onSubmit={handleCreateOrder} 
        />
      </main>
    </div>
  );
}

export default App;